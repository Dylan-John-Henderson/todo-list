import { useEffect, useReducer } from 'react';
import { useSearchParams } from 'react-router';
import TodoForm from '../features/Todos/TodoForm.jsx';
import TodoList from '../features/Todos/TodoList/TodoList.jsx';
import SortBy from '../shared/SortBy.jsx';
import FilterInput from '../shared/FilterInput.jsx';
import StatusFilter from '../shared/StatusFilter.jsx';
import Button from '../shared/Button.jsx';
import { LoadingState, ErrorState } from '../shared/StatusMessage.jsx';
import useDebounce from '../utils/useDebounce.js';
import { assertOk, getFriendlyErrorMessage } from '../utils/errorMessages.js';
import { sanitizeText } from '../utils/todoValidation.js';
import { normalizeTodo } from '../utils/normalizeTodo.js';
import {
  todoReducer,
  initialTodoState,
  TODO_ACTIONS,
} from '../reducers/todoReducer';
import { useAuth } from '../contexts/AuthContext.jsx';
import styles from './TodosPage.module.css';

const DEFAULT_LIMIT = 99;

function TodosPage() {
  const { token } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [state, dispatch] = useReducer(todoReducer, initialTodoState);

  // Status filter and pagination live in the URL so they survive
  // back/forward navigation and can be bookmarked
  const statusFilter = searchParams.get('status') || 'all';
  const pageParam = parseInt(searchParams.get('page') ?? '0', 10);
  const limitParam = parseInt(
    searchParams.get('limit') ?? String(DEFAULT_LIMIT),
    10
  );
  const page = Number.isFinite(pageParam) && pageParam >= 0 ? pageParam : 0;
  const limit =
    Number.isFinite(limitParam) && limitParam > 0 ? limitParam : DEFAULT_LIMIT;
  const {
    todoList,
    error,
    filterError,
    isTodoListLoading,
    sortBy,
    sortDirection,
    filterTerm,
    dataVersion,
  } = state;
  const debouncedFilterTerm = useDebounce(sanitizeText(filterTerm), 300);

  const handleFilterChange = (newTerm) => {
    dispatch({
      type: TODO_ACTIONS.SET_FILTER,
      payload: { filterTerm: newTerm },
    });
  };

  // Every task request needs the CSRF token and the session cookie
  function apiRequest(path, method, body) {
    return fetch(path, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-TOKEN': token,
      },
      credentials: 'include',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  useEffect(() => {
    async function fetchTodos() {
      dispatch({ type: TODO_ACTIONS.FETCH_START });
      try {
        const paramsObject = {
          sortBy,
          sortDirection,
          page: String(page),
          limit: String(limit),
        };
        if (debouncedFilterTerm) {
          paramsObject.find = debouncedFilterTerm;
        }
        const params = new URLSearchParams(paramsObject);
        const response = await fetch(`/api/tasks?${params}`, {
          headers: {
            'X-CSRF-TOKEN': token,
          },
          credentials: 'include',
        });
        // The API answers 404 when no todos match, which just means an empty list
        if (response.status === 404) {
          dispatch({ type: TODO_ACTIONS.FETCH_SUCCESS, payload: { todos: [] } });
          return;
        }
        assertOk(response);

        const data = await response.json();
        dispatch({
          type: TODO_ACTIONS.FETCH_SUCCESS,
          payload: { todos: (data.tasks ?? []).map(normalizeTodo) },
        });
      } catch (error) {
        const isFilterError =
          Boolean(debouncedFilterTerm) ||
          sortBy !== initialTodoState.sortBy ||
          sortDirection !== initialTodoState.sortDirection;
        dispatch({
          type: TODO_ACTIONS.FETCH_ERROR,
          payload: {
            message: getFriendlyErrorMessage(
              isFilterError ? 'filter or sort your todos' : 'load your todos',
              error
            ),
            isFilterError,
          },
        });
      }
    }

    if (token) {
      fetchTodos();
    }
  }, [token, sortBy, sortDirection, debouncedFilterTerm, page, limit]);

  const handlePageChange = (nextPage) => {
    const safePage = Math.max(0, nextPage);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('page', String(safePage));
    nextParams.set('limit', String(limit));
    setSearchParams(nextParams);
  };

  async function addTodo(todoTitle) {
    const newTodo = {
      id: Date.now(),
      title: todoTitle,
      isCompleted: false,
    };

    dispatch({
      type: TODO_ACTIONS.ADD_TODO_START,
      payload: { todo: newTodo },
    });

    try {
      const response = await apiRequest('/api/tasks', 'POST', {
        title: newTodo.title,
        isCompleted: newTodo.isCompleted,
      });
      assertOk(response);

      const savedTodo = await response.json();
      dispatch({
        type: TODO_ACTIONS.ADD_TODO_SUCCESS,
        payload: { tempId: newTodo.id, savedTodo: normalizeTodo(savedTodo) },
      });
    } catch (err) {
      dispatch({
        type: TODO_ACTIONS.ADD_TODO_ERROR,
        payload: {
          tempId: newTodo.id,
          message: getFriendlyErrorMessage('add your todo', err),
        },
      });
    }
  }

  async function toggleTodo(id) {
    const originalTodo = todoList.find((todo) => todo.id === id);
    if (!originalTodo) return;

    dispatch({
      type: TODO_ACTIONS.TOGGLE_TODO_START,
      payload: { id },
    });

    try {
      const response = await apiRequest(`/api/tasks/${id}`, 'PATCH', {
        isCompleted: !originalTodo.isCompleted,
      });
      assertOk(response);
      dispatch({ type: TODO_ACTIONS.TOGGLE_TODO_SUCCESS });
    } catch (err) {
      dispatch({
        type: TODO_ACTIONS.TOGGLE_TODO_ERROR,
        payload: {
          originalTodo,
          message: getFriendlyErrorMessage('update your todo', err),
        },
      });
    }
  }

  async function updateTodo(editedTodo) {
    const originalTodo = todoList.find((todo) => todo.id === editedTodo.id);
    if (!originalTodo) return;

    dispatch({
      type: TODO_ACTIONS.UPDATE_TODO_START,
      payload: { todo: editedTodo },
    });

    try {
      const response = await apiRequest(`/api/tasks/${editedTodo.id}`, 'PATCH', {
        title: editedTodo.title,
        isCompleted: editedTodo.isCompleted,
      });
      assertOk(response);
      dispatch({ type: TODO_ACTIONS.UPDATE_TODO_SUCCESS });
    } catch (err) {
      dispatch({
        type: TODO_ACTIONS.UPDATE_TODO_ERROR,
        payload: {
          originalTodo,
          message: getFriendlyErrorMessage('save your changes', err),
        },
      });
    }
  }

  async function deleteTodo(id) {
    const index = todoList.findIndex((todo) => todo.id === id);
    if (index === -1) return;
    const originalTodo = todoList[index];

    dispatch({
      type: TODO_ACTIONS.DELETE_TODO_START,
      payload: { id },
    });

    try {
      const response = await apiRequest(`/api/tasks/${id}`, 'DELETE');
      assertOk(response);
      dispatch({ type: TODO_ACTIONS.DELETE_TODO_SUCCESS });
    } catch (err) {
      dispatch({
        type: TODO_ACTIONS.DELETE_TODO_ERROR,
        payload: {
          originalTodo,
          index,
          message: getFriendlyErrorMessage('delete your todo', err),
        },
      });
    }
  }

  // A short page means there is nothing after it
  const isLastPage = todoList.length < limit;

  return (
    <div className={styles.page}>
      <div className={styles.heading}>
        <h2>Todos</h2>
        <StatusFilter />
      </div>

      <TodoForm onAddTodo={addTodo} />

      <div className={styles.toolbar}>
        <FilterInput
          filterTerm={filterTerm}
          onFilterChange={handleFilterChange}
        />
        <SortBy
          sortBy={sortBy}
          sortDirection={sortDirection}
          onSortByChange={(newSortBy) =>
            dispatch({
              type: TODO_ACTIONS.SET_SORT,
              payload: { sortBy: newSortBy, sortDirection },
            })
          }
          onSortDirectionChange={(newSortDirection) =>
            dispatch({
              type: TODO_ACTIONS.SET_SORT,
              payload: { sortBy, sortDirection: newSortDirection },
            })
          }
        />
      </div>

      {error && (
        <ErrorState
          message={error}
          actions={[
            {
              label: 'Dismiss',
              onClick: () => dispatch({ type: TODO_ACTIONS.CLEAR_ERROR }),
            },
          ]}
        />
      )}
      {filterError && (
        <ErrorState
          message={filterError}
          actions={[
            {
              label: 'Dismiss',
              onClick: () =>
                dispatch({ type: TODO_ACTIONS.CLEAR_FILTER_ERROR }),
            },
            {
              label: 'Reset filters',
              onClick: () => dispatch({ type: TODO_ACTIONS.RESET_FILTERS }),
            },
          ]}
        />
      )}

      {isTodoListLoading && todoList.length === 0 ? (
        <LoadingState message="Loading your todos..." />
      ) : (
        <div
          className={isTodoListLoading ? styles.refreshing : undefined}
          aria-busy={isTodoListLoading}
        >
          <TodoList
            todoList={todoList}
            onToggleTodo={toggleTodo}
            onUpdateTodo={updateTodo}
            onDeleteTodo={deleteTodo}
            dataVersion={dataVersion}
            statusFilter={statusFilter}
            hasSearch={Boolean(debouncedFilterTerm)}
          />
        </div>
      )}

      {(page > 0 || !isLastPage) && (
        <nav className={styles.pagination} aria-label="Pagination">
          <Button
            variant="secondary"
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 0 || isTodoListLoading}
          >
            Previous
          </Button>
          <span className={styles.pageNumber}>Page {page + 1}</span>
          <Button
            variant="secondary"
            onClick={() => handlePageChange(page + 1)}
            disabled={isLastPage || isTodoListLoading}
          >
            Next
          </Button>
        </nav>
      )}
    </div>
  );
}

export default TodosPage;

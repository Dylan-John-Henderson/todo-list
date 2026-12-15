import { useMemo } from 'react';
import TodoListItem from './TodoListItem.jsx';
import { EmptyState } from '../../../shared/StatusMessage.jsx';
import styles from './TodoList.module.css';

const EMPTY_MESSAGES = {
  all: {
    title: 'No todos yet',
    message: 'Add your first todo above to get started.',
  },
  active: {
    title: 'All caught up',
    message: 'You have no active todos. Add one above or enjoy the break.',
  },
  completed: {
    title: 'Nothing completed yet',
    message: 'Tick off a todo and it will show up here.',
  },
};

function TodoList({
  todoList,
  onToggleTodo,
  onUpdateTodo,
  onDeleteTodo,
  dataVersion,
  statusFilter,
  hasSearch,
}) {
  // Filter by the status chosen in the URL (?status=active|completed)
  const filteredTodoList = useMemo(() => {
    let filteredTodos;
    switch (statusFilter) {
      case 'completed':
        filteredTodos = todoList.filter((todo) => todo.isCompleted);
        break;
      case 'active':
        filteredTodos = todoList.filter((todo) => !todo.isCompleted);
        break;
      case 'all':
      default:
        filteredTodos = todoList;
        break;
    }

    return {
      version: dataVersion,
      todos: filteredTodos,
    };
  }, [todoList, dataVersion, statusFilter]);

  if (filteredTodoList.todos.length === 0) {
    const { title, message } = hasSearch
      ? {
          title: 'No matching todos',
          message: 'Try a different search term or clear the search box.',
        }
      : EMPTY_MESSAGES[statusFilter] ?? EMPTY_MESSAGES.all;
    return <EmptyState title={title} message={message} />;
  }

  return (
    <ul className={styles.list}>
      {filteredTodoList.todos.map((todo) => (
        <TodoListItem
          key={todo.id}
          todo={todo}
          onToggleTodo={onToggleTodo}
          onUpdateTodo={onUpdateTodo}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;

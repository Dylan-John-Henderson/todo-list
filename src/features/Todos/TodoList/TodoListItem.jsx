import { useState } from 'react';
import TextInputWithLabel from '../../../shared/TextInputWithLabel';
import Button from '../../../shared/Button';
import {
  getTodoTitleError,
  sanitizeText,
  TODO_TITLE_MAX_LENGTH,
} from '../../../utils/todoValidation';
import useEditableTitle from '../../../hooks/useEditableTitle';
import styles from './TodoListItem.module.css';

function TodoListItem({ todo, onToggleTodo, onUpdateTodo, onDeleteTodo }) {
  const {
    isEditing,
    workingTitle,
    startEditing,
    cancelEdit,
    updateTitle,
    finishEdit,
  } = useEditableTitle(todo.title);
  const [hasTriedSave, setHasTriedSave] = useState(false);

  const titleError = getTodoTitleError(workingTitle);
  const checkboxId = `checkbox${todo.id}`;

  function handleEdit(event) {
    updateTitle(event.target.value);
  }

  function handleStartEditing() {
    setHasTriedSave(false);
    startEditing();
  }

  function handleUpdate(event) {
    event.preventDefault();
    if (!isEditing) return;
    setHasTriedSave(true);
    if (titleError) return;
    const finalTitle = sanitizeText(finishEdit());
    if (finalTitle !== todo.title) {
      onUpdateTodo({ ...todo, title: finalTitle });
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      cancelEdit();
    }
  }

  const itemClass = [styles.item, todo.isCompleted && styles.completed]
    .filter(Boolean)
    .join(' ');

  if (isEditing) {
    return (
      <li className={itemClass}>
        <form
          className={styles.editForm}
          onSubmit={handleUpdate}
          onKeyDown={handleKeyDown}
          noValidate
        >
          <TextInputWithLabel
            elementId={`todoTitle${todo.id}`}
            labelText={`Edit "${todo.title}"`}
            hideLabel
            value={workingTitle}
            maxLength={TODO_TITLE_MAX_LENGTH}
            error={hasTriedSave ? titleError : ''}
            onChange={handleEdit}
          />
          <div className={styles.actions}>
            <Button variant="secondary" size="sm" onClick={cancelEdit}>
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={hasTriedSave && Boolean(titleError)}
            >
              Save
            </Button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className={itemClass}>
      <div className={styles.view}>
        <input
          type="checkbox"
          id={checkboxId}
          className={styles.checkbox}
          checked={todo.isCompleted}
          onChange={() => onToggleTodo(todo.id)}
        />
        <label htmlFor={checkboxId} className={styles.title}>
          <span className="visually-hidden">
            {todo.isCompleted ? 'Mark as active: ' : 'Mark as complete: '}
          </span>
          {todo.title}
        </label>
        <div className={styles.actions}>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleStartEditing}
            aria-label={`Edit "${todo.title}"`}
          >
            Edit
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => onDeleteTodo(todo.id)}
            aria-label={`Delete "${todo.title}"`}
          >
            Delete
          </Button>
        </div>
      </div>
    </li>
  );
}

export default TodoListItem;

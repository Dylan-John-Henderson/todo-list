import { useRef, useState } from 'react';
import TextInputWithLabel from '../../shared/TextInputWithLabel';
import Button from '../../shared/Button';
import {
  getTodoTitleError,
  sanitizeText,
  TODO_TITLE_MAX_LENGTH,
} from '../../utils/todoValidation';
import styles from './TodoForm.module.css';

function TodoForm({ onAddTodo }) {
  const inputRef = useRef();
  const [workingTodoTitle, setWorkingTodoTitle] = useState('');
  // Only show validation messages after the user tries to submit
  const [hasTriedSubmit, setHasTriedSubmit] = useState(false);

  const titleError = getTodoTitleError(workingTodoTitle);

  const handleAddTodo = (event) => {
    event.preventDefault();
    setHasTriedSubmit(true);

    if (titleError) {
      inputRef.current.focus();
      return;
    }

    onAddTodo(sanitizeText(workingTodoTitle));
    setWorkingTodoTitle('');
    setHasTriedSubmit(false);
    inputRef.current.focus();
  };

  return (
    <form className={styles.form} onSubmit={handleAddTodo} noValidate>
      <TextInputWithLabel
        elementId="todoTitle"
        labelText="New todo"
        placeholder="What needs to be done?"
        ref={inputRef}
        value={workingTodoTitle}
        maxLength={TODO_TITLE_MAX_LENGTH}
        error={hasTriedSubmit ? titleError : ''}
        onChange={(event) => setWorkingTodoTitle(event.target.value)}
      />
      <Button
        type="submit"
        className={styles.submit}
        disabled={hasTriedSubmit && Boolean(titleError)}
      >
        Add Todo
      </Button>
    </form>
  );
}

export default TodoForm;

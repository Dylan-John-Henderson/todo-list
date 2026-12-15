import Button from './Button.jsx';
import styles from './StatusMessage.module.css';

// Loading, error and empty states share one component so they look consistent
// across the todo list, profile page and login form.
export function LoadingState({ message = 'Loading...' }) {
  return (
    <div className={`${styles.status} ${styles.loading}`} role="status">
      <span className={styles.spinner} aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

export function ErrorState({ message, actions = [] }) {
  return (
    <div className={`${styles.status} ${styles.error}`} role="alert">
      <span className={styles.icon} aria-hidden="true">
        !
      </span>
      <p className={styles.text}>{message}</p>
      {actions.length > 0 && (
        <div className={styles.actions}>
          {actions.map(({ label, onClick }) => (
            <Button key={label} variant="secondary" size="sm" onClick={onClick}>
              {label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}

export function EmptyState({ title, message }) {
  return (
    <div className={`${styles.status} ${styles.empty}`}>
      <span className={styles.emptyIcon} aria-hidden="true">
        ✓
      </span>
      <div>
        {title && <p className={styles.emptyTitle}>{title}</p>}
        <p className={styles.text}>{message}</p>
      </div>
    </div>
  );
}

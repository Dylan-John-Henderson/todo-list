import styles from './TextInputWithLabel.module.css';

function TextInputWithLabel({
  elementId,
  labelText,
  onChange,
  ref,
  value,
  maxLength,
  error,
  hideLabel = false,
  placeholder,
}) {
  const errorId = `${elementId}-error`;
  const countId = `${elementId}-count`;
  // Only show the counter once the user gets close to the limit
  const showCount = maxLength && value.length >= maxLength * 0.8;

  return (
    <div className={styles.field}>
      <label
        htmlFor={elementId}
        className={hideLabel ? 'visually-hidden' : undefined}
      >
        {labelText}
      </label>
      <input
        type="text"
        id={elementId}
        ref={ref}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
        placeholder={placeholder}
        autoComplete="off"
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={
          [error && errorId, showCount && countId].filter(Boolean).join(' ') ||
          undefined
        }
      />
      <div className={styles.meta}>
        {error && (
          <p id={errorId} className={styles.error}>
            {error}
          </p>
        )}
        {showCount && (
          <p id={countId} className={styles.count}>
            {value.length}/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
}

export default TextInputWithLabel;

import styles from './Button.module.css';

// Shared button so add, edit, delete, filter and pagination actions all look
// and behave the same. `variant` picks the colour role from the design tokens.
function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  const classes = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}

export default Button;

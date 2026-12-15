import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { useAuth } from '../contexts/AuthContext.jsx';
import Button from '../shared/Button.jsx';
import { ErrorState } from '../shared/StatusMessage.jsx';
import {
  getLoginErrors,
  EMAIL_MAX_LENGTH,
  PASSWORD_MAX_LENGTH,
} from '../utils/todoValidation.js';
import styles from './Page.module.css';

function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [isLoggingOn, setIsLoggingOn] = useState(false);

  // Where the user was trying to go before being sent here (default /todos)
  const from = location.state?.from?.pathname || '/todos';

  // Once authenticated, send the user on to their intended destination
  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  async function handleSubmit(event) {
    event.preventDefault();
    setAuthError('');

    const errors = getLoginErrors({ email, password });
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsLoggingOn(true);
    const result = await login(email.trim(), password);
    if (!result.success) {
      setAuthError(result.error);
      setIsLoggingOn(false);
    }
    // On success, the useEffect above handles the redirect
  }

  return (
    <div className={`${styles.card} ${styles.narrow}`}>
      <h2>Log On</h2>
      <p className={styles.muted}>Sign in to see and manage your todos.</p>
      {authError && <ErrorState message={authError} />}
      <form onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            maxLength={EMAIL_MAX_LENGTH}
            autoComplete="email"
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={fieldErrors.email ? 'true' : undefined}
            aria-describedby={fieldErrors.email ? 'email-error' : undefined}
            required
          />
          {fieldErrors.email && (
            <p id="email-error" className={styles.fieldError}>
              {fieldErrors.email}
            </p>
          )}
        </div>
        <div className={styles.field}>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            maxLength={PASSWORD_MAX_LENGTH}
            autoComplete="current-password"
            onChange={(event) => setPassword(event.target.value)}
            aria-invalid={fieldErrors.password ? 'true' : undefined}
            aria-describedby={
              fieldErrors.password ? 'password-error' : undefined
            }
            required
          />
          {fieldErrors.password && (
            <p id="password-error" className={styles.fieldError}>
              {fieldErrors.password}
            </p>
          )}
        </div>
        <Button
          type="submit"
          className={styles.fullWidth}
          disabled={isLoggingOn}
        >
          {isLoggingOn ? 'Logging on...' : 'Log On'}
        </Button>
      </form>
    </div>
  );
}

export default LoginPage;

import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../contexts/AuthContext.jsx';
import { LoadingState, ErrorState } from '../shared/StatusMessage.jsx';
import { assertOk, getFriendlyErrorMessage } from '../utils/errorMessages.js';
import styles from './Page.module.css';

function ProfilePage() {
  const { email, token, isAuthenticated } = useAuth();
  const [todoStats, setTodoStats] = useState({
    total: 0,
    completed: 0,
    active: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchTodoStats() {
      if (!token) return;

      try {
        setLoading(true);
        setError('');

        const options = {
          method: 'GET',
          headers: { 'X-CSRF-TOKEN': token },
          credentials: 'include',
        };

        // Relative path so the request goes through the Vite proxy
        const response = await fetch('/api/tasks', options);

        // The API answers 404 when the user has no todos yet
        let tasks = [];
        if (response.status !== 404) {
          assertOk(response);
          const data = await response.json();
          tasks = data.tasks ?? [];
        }

        // Calculate statistics
        const total = tasks.length;
        const completed = tasks.filter((todo) => todo.isCompleted).length;
        const active = total - completed;

        setTodoStats({ total, completed, active });
      } catch (err) {
        setError(getFriendlyErrorMessage('load your statistics', err));
      } finally {
        setLoading(false);
      }
    }

    fetchTodoStats();
  }, [token]);

  const completionPercent =
    todoStats.total > 0
      ? Math.round((todoStats.completed / todoStats.total) * 100)
      : 0;

  return (
    <div>
      <h2>Profile</h2>

      <section className={styles.card}>
        <h3>Account</h3>
        <dl className={styles.details}>
          <dt>Email</dt>
          <dd>{email}</dd>
          <dt>Status</dt>
          <dd>{isAuthenticated ? 'Logged in' : 'Logged out'}</dd>
        </dl>
      </section>

      <section className={styles.card}>
        <h3>Todo Statistics</h3>
        {loading ? (
          <LoadingState message="Loading statistics..." />
        ) : error ? (
          <ErrorState message={error} />
        ) : todoStats.total === 0 ? (
          <p className={styles.muted}>
            You don't have any todos yet. <Link to="/todos">Add one now</Link>.
          </p>
        ) : (
          <>
            <ul className={styles.stats}>
              <li className={styles.stat}>
                <span className={styles.statValue}>{todoStats.total}</span>
                <span className={styles.statLabel}>Total</span>
              </li>
              <li className={styles.stat}>
                <span className={styles.statValue}>{todoStats.active}</span>
                <span className={styles.statLabel}>Active</span>
              </li>
              <li className={styles.stat}>
                <span className={styles.statValue}>{todoStats.completed}</span>
                <span className={styles.statLabel}>Completed</span>
              </li>
            </ul>
            <div
              className={styles.progress}
              role="progressbar"
              aria-valuenow={completionPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Todos completed"
            >
              <div
                className={styles.progressBar}
                style={{ width: `${completionPercent}%` }}
              />
            </div>
            <p className={styles.muted}>
              You have completed {completionPercent}% of your todos.
            </p>
          </>
        )}
      </section>
    </div>
  );
}

export default ProfilePage;

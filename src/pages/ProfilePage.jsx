import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';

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

        if (response.status === 401) {
          throw new Error('Unauthorized');
        }

        if (!response.ok) {
          throw new Error('Failed to fetch todos');
        }

        const todos = await response.json();

        // Calculate statistics
        const total = todos.tasks.length;
        const completed = todos.tasks.filter((todo) => todo.isCompleted).length;
        const active = total - completed;

        setTodoStats({ total, completed, active });
      } catch (err) {
        setError(`Error loading statistics: ${err.message}`);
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

      <section>
        <h3>Account</h3>
        <p>
          <strong>Name:</strong> {email}
        </p>
        <p>
          <strong>Status:</strong> {isAuthenticated ? 'Logged in' : 'Logged out'}
        </p>
      </section>

      <section>
        <h3>Todo Statistics</h3>
        {loading ? (
          <p>Loading statistics...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : (
          <>
            <ul>
              <li>Total todos: {todoStats.total}</li>
              <li>Completed: {todoStats.completed}</li>
              <li>Active: {todoStats.active}</li>
            </ul>
            {todoStats.total > 0 ? (
              <p>You have completed {completionPercent}% of your todos.</p>
            ) : (
              <p>You don't have any todos yet.</p>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export default ProfilePage;

import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext.jsx';
import Button from '../shared/Button.jsx';
import styles from './Logoff.module.css';

function Logoff() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [logoffError, setLogoffError] = useState('');
  const [isLoggingOff, setIsLoggingOff] = useState(false);

  async function handleLogoff() {
    setIsLoggingOff(true);
    setLogoffError('');

    const result = await logout();

    if (result.success) {
      // Always land on the login page after logging off
      navigate('/login');
    } else {
      setLogoffError(result.error);
      setIsLoggingOff(false);
    }
  }

  return (
    <div className={styles.logoff}>
      {logoffError && (
        <p className={styles.error} role="alert">
          {logoffError}
        </p>
      )}
      <Button
        variant="secondary"
        size="sm"
        onClick={handleLogoff}
        disabled={isLoggingOff}
      >
        {isLoggingOff ? 'Logging off...' : 'Log Off'}
      </Button>
    </div>
  );
}

export default Logoff;

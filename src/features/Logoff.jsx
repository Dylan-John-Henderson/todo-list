import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext.jsx';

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
    <div>
      {logoffError && <p className="error">{logoffError}</p>}
      <button type="button" onClick={handleLogoff} disabled={isLoggingOff}>
        {isLoggingOff ? 'Logging off...' : 'Log Off'}
      </button>
    </div>
  );
}

export default Logoff;

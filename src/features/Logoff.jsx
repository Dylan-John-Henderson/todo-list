import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';

function Logoff() {
  const { logout } = useAuth();
  const [logoffError, setLogoffError] = useState('');

  async function handleLogoff() {
    setLogoffError('');
    const result = await logout();
    if (!result.success) {
      setLogoffError(result.error);
    }
  }

  return (
    <div>
      {logoffError && <p className="error">{logoffError}</p>}
      <button type="button" onClick={handleLogoff}>
        Log Off
      </button>
    </div>
  );
}

export default Logoff;

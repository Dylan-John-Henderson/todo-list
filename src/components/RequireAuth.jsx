import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext.jsx';
import { LoadingState } from '../shared/StatusMessage.jsx';

// Wraps routes that need a logged-in user. Anyone else is sent to /login,
// with the page they asked for saved so they can be sent back after logging in.
function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true, state: { from: location } });
    }
  }, [isAuthenticated, navigate, location]);

  if (!isAuthenticated) {
    return <LoadingState message="Redirecting to log on..." />;
  }

  return children;
}

export default RequireAuth;

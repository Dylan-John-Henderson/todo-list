import Logoff from '../features/Logoff.jsx';
import Navigation from './Navigation.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';

function Header() {
  const { email, isAuthenticated } = useAuth();

  return (
    <header>
      <h1>My Tasks</h1>
      <Navigation />
      {isAuthenticated && (
        <>
          <p>Signed in as {email}</p>
          <Logoff />
        </>
      )}
    </header>
  );
}

export default Header;

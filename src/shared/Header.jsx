import { Link } from 'react-router';
import Logoff from '../features/Logoff.jsx';
import Navigation from './Navigation.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import styles from './Header.module.css';

function Header() {
  const { email, isAuthenticated } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <h1 className={styles.brand}>
          <Link to="/">
            <span className={styles.logo} aria-hidden="true">
              ✓
            </span>
            My Tasks
          </Link>
        </h1>
        <Navigation />
        {isAuthenticated && (
          <div className={styles.account}>
            <p className={styles.email} title={email}>
              <span className="visually-hidden">Signed in as </span>
              {email}
            </p>
            <Logoff />
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;

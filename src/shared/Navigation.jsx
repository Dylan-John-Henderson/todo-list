import { NavLink } from 'react-router';
import { useAuth } from '../contexts/AuthContext.jsx';
import styles from './Navigation.module.css';

// NavLink calls this with { isActive } so the current page's link stands out
function navLinkClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

function Navigation() {
  const { isAuthenticated } = useAuth();

  return (
    <nav aria-label="Main">
      <ul className={styles.list}>
        {isAuthenticated ? (
          <>
            <li>
              <NavLink to="/todos" className={navLinkClass}>
                Todos
              </NavLink>
            </li>
            <li>
              <NavLink to="/profile" className={navLinkClass}>
                Profile
              </NavLink>
            </li>
          </>
        ) : (
          <li>
            <NavLink to="/login" className={navLinkClass}>
              Log On
            </NavLink>
          </li>
        )}
        <li>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;

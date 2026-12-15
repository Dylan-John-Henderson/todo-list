import { Link, useLocation } from 'react-router';
import styles from './Page.module.css';

function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <div className={styles.card}>
      <h2>404: Page Not Found</h2>
      <p className={styles.muted}>
        Sorry, there is no page at <code>{pathname}</code>.
      </p>
      <p>Try one of these instead:</p>
      <ul className={styles.links}>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/todos">Todos</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
      </ul>
    </div>
  );
}

export default NotFoundPage;

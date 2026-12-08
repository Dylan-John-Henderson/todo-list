import { Link, useLocation } from 'react-router';

function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <div>
      <h2>404: Page Not Found</h2>
      <p>
        Sorry, there is no page at <code>{pathname}</code>.
      </p>
      <p>Try one of these instead:</p>
      <ul>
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

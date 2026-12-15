import { Link, useSearchParams } from 'react-router';
import styles from './StatusFilter.module.css';

const STATUS_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

// Status filter stored in the URL (?status=active|completed) so it can be
// bookmarked, shared and stepped through with back/forward
function StatusFilter() {
  const [searchParams] = useSearchParams();
  const currentStatus = searchParams.get('status') || 'all';

  function buildSearch(status) {
    const nextParams = new URLSearchParams(searchParams);

    if (status === 'all') {
      // Remove status param for 'all' to keep URL clean
      nextParams.delete('status');
    } else {
      nextParams.set('status', status);
    }

    // Reset pagination when filter changes
    nextParams.set('page', '0');
    if (!nextParams.get('limit')) {
      nextParams.set('limit', '99');
    }

    return `?${nextParams}`;
  }

  return (
    <nav aria-label="Filter todos by status">
      <ul className={styles.tabs}>
        {STATUS_OPTIONS.map(({ value, label }) => {
          const isActive = value === currentStatus;
          return (
            <li key={value}>
              <Link
                to={{ search: buildSearch(value) }}
                className={`${styles.tab} ${isActive ? styles.active : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default StatusFilter;

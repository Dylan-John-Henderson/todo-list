import { SEARCH_MAX_LENGTH } from '../utils/todoValidation';
import styles from './Toolbar.module.css';

function FilterInput({ filterTerm, onFilterChange }) {
  return (
    <div className={`${styles.control} ${styles.grow}`}>
      <label htmlFor="filterInput">Search todos</label>
      <input
        id="filterInput"
        type="search"
        value={filterTerm}
        maxLength={SEARCH_MAX_LENGTH}
        onChange={(e) => onFilterChange(e.target.value)}
        placeholder="Search by title..."
        autoComplete="off"
      />
    </div>
  );
}

export default FilterInput;

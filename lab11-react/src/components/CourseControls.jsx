import styles from './CourseControls.module.css';

// Reusable controls: values and change handlers arrive as props
function CourseControls({ searchText, filter, sortBy, onSearchChange, onFilterChange, onSortChange }) {
  return (
    <section className={styles.controls}>
      <label className={styles.label}>
        Search
        <input
          className={styles.input}
          type="text"
          value={searchText}
          placeholder="Search code, title, instructor or tag"
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>

      <label className={styles.label}>
        Filter
        <select className={styles.input} value={filter} onChange={(event) => onFilterChange(event.target.value)}>
          <option value="all">All courses</option>
          <option value="open">Open only</option>
          <option value="closed">Closed only</option>
        </select>
      </label>

      <label className={styles.label}>
        Sort by
        <select className={styles.input} value={sortBy} onChange={(event) => onSortChange(event.target.value)}>
          <option value="title">Title</option>
          <option value="progress">Progress</option>
          <option value="credits">Credit hours</option>
        </select>
      </label>
    </section>
  );
}

export default CourseControls;

import styles from './CourseCard.module.css';
import Badge from './Badge';

function CourseCard({ code, title, instructor, credits, progress, isOpen = true, tags = [], onEnroll, children }) {
  // Combine two CSS Module classes depending on a prop
  const cardClass = `${styles.card} ${isOpen ? styles.open : styles.closed}`;

  return (
    <article className={cardClass}>
      <span className={styles.code}>{code}</span>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.meta}>
        {instructor} &bull; {credits} credit hours
      </p>

      <div className={styles.tags}>
        {tags.map((tag) => (
          <Badge key={tag} text={tag} />
        ))}
      </div>

      <div className={styles.track}>
        {/* Inline style: the width depends on the progress prop */}
        <div className={styles.bar} style={{ width: `${progress}%` }} />
      </div>
      <p className={styles.meta}>Course progress: {progress}%</p>

      {children}

      <button className={styles.button} disabled={!isOpen} onClick={() => onEnroll(code)}>
        {isOpen ? 'Enroll' : 'Registration closed'}
      </button>
    </article>
  );
}

export default CourseCard;

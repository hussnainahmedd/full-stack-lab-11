import styles from './CourseCard.module.css';
import Badge from './Badge';
import Button from './Button';
import ProgressBar from './ProgressBar';

const tagColors = {
  React: '#2563eb',
  NestJS: '#059669',
  PostgreSQL: '#7c3aed',
  SQL: '#0891b2',
  Normalization: '#db2777',
  Threads: '#ea580c',
  MPI: '#4f46e5',
  Trees: '#16a34a',
  Graphs: '#9333ea',
  Sorting: '#ca8a04',
  UML: '#0f766e',
  Agile: '#be185d',
};

function CourseCard({ code, title, instructor, credits, progress, isOpen = true, isEnrolled = false, tags = [], onEnroll, children }) {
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
          <Badge key={tag} text={tag} color={tagColors[tag]} />
        ))}
      </div>

      <ProgressBar percent={progress} color={isEnrolled ? '#16a34a' : isOpen ? '#2563eb' : '#9ca3af'} />

      {children}

      <Button disabled={!isOpen || isEnrolled} onClick={() => onEnroll(code)}>
        {isEnrolled ? 'Enrolled' : isOpen ? 'Enroll' : 'Registration closed'}
      </Button>
    </article>
  );
}

export default CourseCard;

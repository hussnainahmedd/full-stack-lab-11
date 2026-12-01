import CourseCard from './CourseCard';
import styles from './CourseList.module.css';

function CourseList({ courses, onEnroll }) {
  if (courses.length === 0) {
    return <p>No courses available.</p>;
  }

  return (
    <section className={styles.grid}>
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          code={course.code}
          title={course.title}
          instructor={course.instructor}
          credits={course.credits}
          progress={course.progress}
          isOpen={course.isOpen}
          tags={course.tags}
          onEnroll={onEnroll}
        >
          {course.code === 'CS-301' && <p>Featured course for this lab.</p>}
        </CourseCard>
      ))}
    </section>
  );
}

export default CourseList;

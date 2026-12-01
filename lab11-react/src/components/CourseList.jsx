import CourseCard from './CourseCard';
import styles from './CourseList.module.css';

function CourseList({ courses, enrolledIds = [], onEnroll }) {
  if (courses.length === 0) {
    return <p>No courses match your search.</p>;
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
          isEnrolled={enrolledIds.includes(course.id)}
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

import Header from './components/Header';
import CourseList from './components/CourseList';
import Footer from './components/Footer';
import { courses } from './data/courses';
import styles from './App.module.css';

function App() {
  const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0);
  const openCount = courses.filter((course) => course.isOpen).length;

  const handleEnroll = (code) => {
    alert(`Enrollment request sent for ${code}`);
  };

  return (
    <>
      <Header title="Course Dashboard" subtitle="CS-301L: React Basics" />

      <p className={styles.summary}>
        Showing <span className={styles.highlight}>{courses.length}</span> courses (
        {openCount} open for enrollment, {totalCredits} credit hours in total).
      </p>

      <CourseList courses={courses} onEnroll={handleEnroll} />
      <Footer />
    </>
  );
}

export default App;

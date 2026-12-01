import { useState } from 'react';
import Header from './components/Header';
import CourseControls from './components/CourseControls';
import CourseList from './components/CourseList';
import Footer from './components/Footer';
import { courses } from './data/courses';
import styles from './App.module.css';

function App() {
  const [searchText, setSearchText] = useState('');
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('title');
  const [enrolledIds, setEnrolledIds] = useState([]);

  const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0);
  const openCount = courses.filter((course) => course.isOpen).length;

  const visibleCourses = courses
    .filter((course) => {
      const search = searchText.trim().toLowerCase();
      const matchesSearch =
        search === '' ||
        course.code.toLowerCase().includes(search) ||
        course.title.toLowerCase().includes(search) ||
        course.instructor.toLowerCase().includes(search) ||
        course.tags.some((tag) => tag.toLowerCase().includes(search));

      const matchesFilter =
        filter === 'all' || (filter === 'open' && course.isOpen) || (filter === 'closed' && !course.isOpen);

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      if (sortBy === 'progress') return b.progress - a.progress;
      if (sortBy === 'credits') return b.credits - a.credits;
      return a.title.localeCompare(b.title);
    });

  const handleEnroll = (code) => {
    const course = courses.find((item) => item.code === code);

    if (!course || enrolledIds.includes(course.id)) {
      return;
    }

    setEnrolledIds([...enrolledIds, course.id]);
    alert(`Enrollment request sent for ${code}`);
  };

  return (
    <>
      <Header title="Course Dashboard" subtitle="CS-301L: React Basics" />

      <p className={styles.summary}>
        Showing <span className={styles.highlight}>{visibleCourses.length}</span> of {courses.length} courses (
        {openCount} open for enrollment, {totalCredits} credit hours in total, {enrolledIds.length} enrolled).
      </p>

      <CourseControls
        searchText={searchText}
        filter={filter}
        sortBy={sortBy}
        onSearchChange={setSearchText}
        onFilterChange={setFilter}
        onSortChange={setSortBy}
      />

      <CourseList courses={visibleCourses} enrolledIds={enrolledIds} onEnroll={handleEnroll} />
      <Footer />
    </>
  );
}

export default App;

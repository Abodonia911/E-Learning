'use client';

import { useState, useEffect } from 'react';
import styles from './Courses.module.css';

const StudentDashboard = () => (
  <div className={styles.dashboard}>
    <div className={styles.statsContainer}>
      <div className={styles.statCard}>
        <h3>Enrolled Courses</h3>
        <p>-</p>
      </div>
      <div className={styles.statCard}>
        <h3>Completed Courses</h3>
        <p>-</p>
      </div>
      <div className={styles.statCard}>
        <h3>Average Score</h3>
        <p>-</p>
      </div>
    </div>
  </div>
);

const InstructorDashboard = () => (
  <div className={styles.dashboard}>
    <h2 className={styles.dashboardTitle}>Instructor Dashboard</h2>
    <div className={styles.dashboardActions}>
      <button className={styles.actionBtn}>
        <span>➕</span> Create Course
      </button>
      <button className={styles.actionBtn}>
        <span>✏️</span> Edit Courses
      </button>
    </div>

    <div className={styles.statsContainer}>
      <div className={styles.statCard}>
        <h3>Total Courses</h3>
        <p>-</p>
      </div>
      <div className={styles.statCard}>
        <h3>Total Students</h3>
        <p>-</p>
      </div>
      <div className={styles.statCard}>
        <h3>Average Score</h3>
        <p>-</p>
      </div>
    </div>
  </div>
);

const CoursesPage = () => {
  const [userRole, setUserRole] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const mockUserRole = 'instructor';
    setUserRole(mockUserRole);
    setCourses([]);
  }, []);

  return (
    <div className={styles.coursesContainer}>
      <div className={styles.searchBar}>
        <input
          type="text"
          placeholder="Search courses..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {userRole === 'instructor' ? <InstructorDashboard /> : <StudentDashboard />}
    </div>
  );
};

export default CoursesPage;

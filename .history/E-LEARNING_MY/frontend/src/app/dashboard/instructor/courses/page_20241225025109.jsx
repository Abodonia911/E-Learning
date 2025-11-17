'use client';

import { useState, useEffect } from 'react';
import styles from './Courses.module.css';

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
      {userRole === 'instructor' ? (
        <InstructorDashboard />
      ) : (
        <StudentDashboard />
      )}
    </div>
  );
};

export default CoursesPage;

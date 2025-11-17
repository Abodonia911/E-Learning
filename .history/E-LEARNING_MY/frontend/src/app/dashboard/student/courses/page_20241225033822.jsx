'use client';

import { useState } from 'react';
import styles from './Courses.module.css';

export default function StudentCourses() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>My Courses</h1>
      </div>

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

      <div className={styles.searchBar}>
        <input
          type="text"
          placeholder="Search your courses..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Enrolled Courses Section */}
      <div className={styles.courseSection}>
        <h2>Enrolled Courses</h2>
        <div className={styles.coursesGrid}>
          <div className={styles.courseCard}>
            <div className={styles.courseContent}>
              <h3>Course Title</h3>
              <p>Course Description</p>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: '0%' }}></div>
              </div>
              <span className={styles.progressText}>0% Complete</span>
            </div>
            <div className={styles.courseActions}>
              <button className={styles.continueButton}>Continue Learning</button>
              <button className={styles.quizButton}>Take Quiz</button>
            </div>
          </div>
        </div>
      </div>

      {/* Completed Courses Section */}
      <div className={styles.courseSection}>
        <h2>Completed Courses</h2>
        <div className={styles.coursesGrid}>
          <div className={styles.courseCard}>
            <div className={styles.courseContent}>
              <h3>Course Title</h3>
              <p>Course Description</p>
              <div className={styles.completedBadge}>
                <span>✓ Completed</span>
                <span className={styles.score}>Score: -</span>
              </div>
            </div>
            <div className={styles.courseActions}>
              <button className={styles.reviewButton}>Review Course</button>
              <button className={styles.certificateButton}>View Certificate</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
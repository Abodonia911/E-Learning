'use client';
/*
import { useState } from 'react';
import styles from './Quizzes.module.css';
import styles from '../correct/path/to/Quizzes.module.css';


export default function StudentQuizzes() {
  const [activeTab, setActiveTab] = useState('available');

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Course Quizzes</h1>
      </div>

      <div className={styles.tabContainer}>
        <button 
          className={`${styles.tabButton} ${activeTab === 'available' ? styles.active : ''}`}
          onClick={() => setActiveTab('available')}
        >
          Available Quizzes
        </button>
        <button 
          className={`${styles.tabButton} ${activeTab === 'completed' ? styles.active : ''}`}
          onClick={() => setActiveTab('completed')}
        >
          Completed Quizzes
        </button>
      </div>

      {activeTab === 'available' ? (
        <div className={styles.quizzesGrid}>
          <div className={styles.quizCard}>
            <div className={styles.quizContent}>
              <h3>Quiz Title</h3>
              <p>Course: Course Name</p>
              <div className={styles.quizInfo}>
                <span>Questions: -</span>
                <span>Time Limit: - mins</span>
              </div>
            </div>
            <div className={styles.quizActions}>
              <button className={styles.startButton}>Start Quiz</button>
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.quizzesGrid}>
          <div className={styles.quizCard}>
            <div className={styles.quizContent}>
              <h3>Quiz Title</h3>
              <p>Course: Course Name</p>
              <div className={styles.quizResult}>
                <span className={styles.score}>Score: -</span>
                <span className={styles.date}>Completed: -</span>
              </div>
            </div>
            <div className={styles.quizActions}>
              <button className={styles.reviewButton}>Review Answers</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

*/
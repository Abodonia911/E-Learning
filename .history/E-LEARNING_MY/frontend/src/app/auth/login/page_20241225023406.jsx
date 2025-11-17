npm"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link'; // Add this
import styles from './Login.module.css';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [role, setRole] = useState('student'); // Add this

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    
    console.log('Logging in with:', email, password);

    // Add routing based on role
    if (role === 'instructor') {
      router.push('/dashboard/instructor/courses');
    } else {
      router.push('/dashboard/student/courses');
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Login</h2>
      <form onSubmit={handleLogin} className={styles.form}>
        <div className={styles.inputContainer}>
          <label htmlFor="email" className={styles.label}>Email</label>
          <input
            type="email"
            id="email"
            className={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className={styles.inputContainer}>
          <label htmlFor="password" className={styles.label}>Password</label>
          <input
            type="password"
            id="password"
            className={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Add role selection */}
        <div className={styles.inputContainer}>
          <label htmlFor="role" className={styles.label}>Role</label>
          <select
            id="role"
            className={styles.input}
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >
            <option value="student">Student</option>
            <option value="instructor">Instructor</option>
          </select>
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <button type="submit" className={styles.button}>Login</button>
      </form>

      <div className={styles.registerLink}>
        <p>
          Don't have an account?{' '}
          <Link href="/auth/register" className={styles.link}>REGISTER</Link>
        </p>
      </div>
    </div>
  );
}
'use client';
import { useState } from 'react';
import Modal from '../Modal/Modal';
import styles from './LoginModal.module.css';

export default function LoginModal({ isOpen, onClose }) {
  const [isSignUp, setIsSignUp] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login/signup success
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isSignUp ? "Create an Account" : "Log In"}>
      <form className={styles.form} onSubmit={handleSubmit}>
        {isSignUp && (
          <div className={styles.inputGroup}>
            <label className={styles.label}>Full Name</label>
            <input type="text" className={styles.input} placeholder="John Doe" required />
          </div>
        )}
        <div className={styles.inputGroup}>
          <label className={styles.label}>Email Address</label>
          <input type="email" className={styles.input} placeholder="you@example.com" required />
        </div>
        <div className={styles.inputGroup}>
          <label className={styles.label}>Password</label>
          <input type="password" className={styles.input} placeholder="••••••••" required />
        </div>
        
        <button type="submit" className={styles.submitBtn}>
          {isSignUp ? "Sign Up" : "Log In"}
        </button>

        <p className={styles.toggleText}>
          {isSignUp ? "Already have an account? " : "Don't have an account? "}
          <span className={styles.toggleLink} onClick={() => setIsSignUp(!isSignUp)}>
            {isSignUp ? "Log In" : "Sign Up"}
          </span>
        </p>
      </form>
    </Modal>
  );
}

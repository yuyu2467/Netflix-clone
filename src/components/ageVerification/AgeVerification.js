import React, { useState } from 'react';
import styles from './AgeVerification.module.css';

const AgeVerification = ({ onAgeVerified }) => {
  const [age, setAge] = useState('');
  const [isMinor, setIsMinor] = useState(false);
  const [error, setError] = useState('');

  const handleAgeChange = (e) => {
    setAge(e.target.value);
    if (error) {
      setError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ageNum = parseInt(age, 10);

    if (isNaN(ageNum) || ageNum <= 0) {
      setError('Please enter a valid age.');
      return;
    }

    if (ageNum < 18) {
      localStorage.setItem('ageRestriction', JSON.stringify({ isMinor: true, startTime: new Date().getTime() }));
      setIsMinor(true);
    } else {
      localStorage.setItem('ageRestriction', JSON.stringify({ isMinor: false }));
      onAgeVerified();
    }
  };

  const handleContinue = () => {
    onAgeVerified();
  };

  if (isMinor) {
    return (
      <div className={styles.overlay}>
        <div className={styles.popup}>
          <h2>Disclaimer</h2>
          <p>Your age is below 18, so you'll be using this site as a minor. The site will be closed automatically in under 30 minutes.</p>
          <button onClick={handleContinue} className={styles.button}>Continue</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2>Age Verification</h2>
        <p>Please enter your age to continue.</p>
        <input
          type="number"
          value={age}
          onChange={handleAgeChange}
          className={styles.input}
          placeholder="Enter your age"
          min="1"
        />
        {error && <p className={styles.error}>{error}</p>}
        <button type="submit" className={styles.button}>Submit</button>
      </form>
    </div>
  );
};

export default AgeVerification;

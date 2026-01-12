import React, { useState } from 'react';
import styles from './AgeVerificationPage.module.css';

const AgeVerificationPage = ({ onComplete }) => {
  const [age, setAge] = useState('');
  const [error, setError] = useState('');
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const handleAgeChange = (e) => {
    setAge(e.target.value);
    setError('');
  };

  const handleSubmit = () => {
    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum <= 0) {
      setError('Please enter a valid age.');
      return;
    }

    if (ageNum < 18) {
      setShowDisclaimer(true);
    } else {
      localStorage.setItem('ageRestriction', JSON.stringify({ isMinor: false }));
      onComplete();
    }
  };

  const handleDisclaimerConfirm = () => {
    localStorage.setItem('ageRestriction', JSON.stringify({ isMinor: true, startTime: new Date().getTime() }));
    onComplete();
  };

  if (showDisclaimer) {
    return (
      <div className={styles.container}>
        <div className={styles.disclaimer}>
          <h2>Disclaimer</h2>
          <p>Your age is below 18, so you'll be using this site as a minor. The site will be closed automatically in under 30 minutes.</p>
          <button onClick={handleDisclaimerConfirm} className={styles.button}>I Understand</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.box}>
        <h1>Age Verification</h1>
        <p>Please enter your age to continue.</p>
        <input
          type="number"
          value={age}
          onChange={handleAgeChange}
          placeholder="Enter your age"
          className={styles.input}
        />
        {error && <p className={styles.error}>{error}</p>}
        <button onClick={handleSubmit} className={styles.button}>Submit</button>
      </div>
    </div>
  );
};

export default AgeVerificationPage;

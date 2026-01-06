import React, { useState } from 'react';
import styles from './Onboarding.module.css';

const AgeVerification = ({ onAgeVerified }) => {
  const [age, setAge] = useState('');
  const [error, setError] = useState('');
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const handleAgeChange = (e) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      setAge(value);
      setError('');
    } else {
      setError('Please enter a valid number for your age.');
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
      setShowDisclaimer(true);
    } else {
      localStorage.removeItem('ageRestriction');
      onAgeVerified();
    }
  };

  const handleDisclaimerContinue = () => {
    onAgeVerified();
  };

  if (showDisclaimer) {
    return (
      <div className={styles.container}>
        <div className={styles.modal}>
          <h2>Disclaimer</h2>
        <p>Your age is below 18, so you'll be using this site as a minor. The site will be closed automatically in under 30 minutes.</p>
          <button onClick={handleDisclaimerContinue} className={styles.button}>Continue</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.modal}>
        <h2>Age Verification</h2>
        <p>Please enter your age to continue.</p>
        <form onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label htmlFor="age" className={styles.label}>Your age</label>
            <input
              type="number"
              id="age"
              value={age}
              onChange={handleAgeChange}
              className={styles.input}
              placeholder="Enter your age"
              aria-describedby="age-error"
            />
          </div>
          {error && <p id="age-error" className={styles.error}>{error}</p>}
          <button type="submit" className={styles.button}>Submit</button>
        </form>
      </div>
    </div>
  );
};

export default AgeVerification;

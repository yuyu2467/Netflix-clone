import React, { useState } from 'react';
import styles from './AgeGate.module.css';

const AgeGate = ({ onAgeVerified }) => {
  const [age, setAge] = useState('');
  const [error, setError] = useState('');
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const handleAgeChange = (e) => {
    setAge(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ageNum = parseInt(age, 10);

    if (isNaN(ageNum) || ageNum <= 0) {
      setError('Please enter a valid age.');
      return;
    }

    setError('');

    localStorage.setItem('ageVerified', 'true');

    if (ageNum < 18) {
      const currentTime = new Date().getTime();
      const restrictionData = {
        isMinor: true,
        startTime: currentTime,
      };
      localStorage.setItem('ageRestriction', JSON.stringify(restrictionData));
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
      <div className={styles.ageGate}>
        <div className={styles.disclaimer}>
          <h2>Disclaimer</h2>
          <p>Your age is below 18, so you'll be using this site as a minor. The site will be closed automatically in under 30 minutes.</p>
          <button onClick={handleDisclaimerContinue} className={styles.submitButton}>Continue</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.ageGate}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2>Age Verification</h2>
        <p>Please enter your age to continue.</p>
        <div className={styles.inputGroup}>
          <label htmlFor="age" className={styles.label}>Your age</label>
          <input
            type="number"
            id="age"
            value={age}
            onChange={handleAgeChange}
            className={styles.input}
            placeholder=" "
          />
        </div>
        {error && <p className={styles.error}>{error}</p>}
        <button type="submit" className={styles.submitButton}>Submit</button>
      </form>
    </div>
  );
};

export default AgeGate;

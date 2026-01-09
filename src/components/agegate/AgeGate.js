import React, { useState } from 'react';
import styles from './styles/AgeGate.module.css';

const AgeGate = ({ onAgeVerified }) => {
  const [age, setAge] = useState('');
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [error, setError] = useState('');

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

    if (ageNum < 18) {
      const currentTime = new Date().getTime();
      const restrictionData = {
        isMinor: true,
        startTime: currentTime,
      };
      localStorage.setItem('ageRestriction', JSON.stringify(restrictionData));
      setShowDisclaimer(true);
    } else {
      localStorage.setItem('ageRestriction', JSON.stringify({ isMinor: false }));
      onAgeVerified();
    }
    setError('');
  };

  const handleDisclaimerContinue = () => {
    onAgeVerified();
  };

  if (showDisclaimer) {
    return (
      <div className={styles.ageGate}>
        <div className={styles.disclaimer}>
          <h2>Disclaimer</h2>
          <p>You're age is below 18, so you'll be using this site as a minor. The site will be closed automatically in under 30 minutes.</p>
          <button onClick={handleDisclaimerContinue}>Continue</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.ageGate}>
      <div className={styles.ageGate__content}>
        <h2>Age Verification</h2>
        <p>Please enter your age to continue.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            placeholder="Your age"
            value={age}
            onChange={handleAgeChange}
            className={styles.ageInput}
          />
          <button type="submit" className={styles.submitBtn}>Submit</button>
          {error && <p className={styles.error}>{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default AgeGate;

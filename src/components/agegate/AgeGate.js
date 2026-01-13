import React, { useState } from 'react';
import styles from './AgeGate.module.css';

function AgeGate({ onAgeVerified }) {
  const [age, setAge] = useState('');
  const [error, setError] = useState('');
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const ageNum = parseInt(age, 10);

    if (isNaN(ageNum) || ageNum <= 0) {
      setError('Please enter a valid age.');
      return;
    }
    setError('');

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
          <h1>Disclaimer</h1>
          <p>Your age is below 18, so you'll be using this site as a minor. The site will be closed automatically in under 30 minutes.</p>
          <button onClick={handleDisclaimerContinue} className={styles.continueButton}>Continue</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.ageGate}>
      <form onSubmit={handleSubmit} className={styles.ageForm}>
        <h1>Age Verification</h1>
        <p>Please enter your age to continue.</p>
        <input
          type="number"
          placeholder="Your age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className={styles.ageInput}
          aria-label="Your age"
        />
        {error && <p className={styles.error}>{error}</p>}
        <button type="submit" className={styles.submitButton}>Submit</button>
      </form>
    </div>
  );
}

export default AgeGate;

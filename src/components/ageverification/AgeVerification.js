import React, { useState } from 'react';
import styles from './AgeVerification.module.css';

const AgeVerification = ({ onAgeVerified }) => {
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
      localStorage.setItem('ageRestriction', JSON.stringify({ isMinor: true, startTime: new Date().getTime() }));
      setShowDisclaimer(true);
    } else {
      localStorage.setItem('ageVerified', 'true');
      onAgeVerified();
    }
  };

  const handleDisclaimerContinue = () => {
    localStorage.setItem('ageVerified', 'true');
    onAgeVerified();
  }

  if (showDisclaimer) {
    return (
      <div className={styles.overlay}>
        <div className={styles.modal}>
          <h2>Disclaimer</h2>
          <p>Your age is below 18, so you'll be using this site as a minor. The site will be closed automatically in under 30 minutes.</p>
          <button onClick={handleDisclaimerContinue} className={styles.button}>Continue</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>Age Verification</h2>
        <p>Please enter your age to continue.</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor='age' className={styles.visuallyHidden}>Your Age</label>
          <input
            id='age'
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Enter your age"
            className={styles.input}
          />
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.button}>Submit</button>
        </form>
      </div>
    </div>
  );
};

export default AgeVerification;

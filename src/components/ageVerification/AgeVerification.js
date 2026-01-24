import React, { useState } from 'react';
import styles from './styles/AgeVerification.module.css';

const AgeVerification = ({ onAgeVerified }) => {
  const [age, setAge] = useState('');
  const [error, setError] = useState('');
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const handleAgeChange = (e) => {
    setAge(e.target.value);
  };

  const handleSubmit = () => {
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
  };

  if (showDisclaimer) {
    return (
      <div className={styles.container}>
        <div className={styles.modal}>
          <h2>Disclaimer</h2>
          <p>Since you are under 18, you will be using this site as a minor. The session will automatically close in 30 minutes.</p>
          <button onClick={handleDisclaimerContinue} className={`${styles.btn} ${styles.btn_primary}`}>Continue</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.modal}>
        <h2>Age Verification</h2>
        <p>Please enter your age to continue.</p>
        <div className={styles.input_container}>
          <label htmlFor="age" className={styles.visuallyHidden}>Your age</label>
          <input
            id="age"
            type="number"
            value={age}
            onChange={handleAgeChange}
            placeholder="Your age"
            className={styles.input}
          />
          <button onClick={handleSubmit} className={`${styles.btn} ${styles.btn_primary}`}>Submit</button>
        </div>
        {error && <p className={styles.error}>{error}</p>}
      </div>
    </div>
  );
};

export default AgeVerification;

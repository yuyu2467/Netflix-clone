import React, { useState } from 'react';
import styles from './styles/AgeVerification.module.css';

function AgeVerification({ onAgeVerified }) {
  const [age, setAge] = useState('');
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const ageNum = parseInt(age, 10);

    if (isNaN(ageNum) || ageNum <= 0) {
      // Handle invalid input if necessary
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
      // Delay allows user to read the message before the app proceeds
      setTimeout(() => {
        localStorage.setItem('ageVerified', 'true');
        onAgeVerified();
      }, 5000); // 5-second delay
    } else {
      localStorage.setItem('ageRestriction', JSON.stringify({ isMinor: false }));
      localStorage.setItem('ageVerified', 'true');
      onAgeVerified();
    }
  };

  return (
    <div className={styles.ageVerification}>
      <h1>Age Verification</h1>
      <p>Please enter your age to continue.</p>
      <form className={styles.ageVerification__form} onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Your age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
        <button type="submit" className={styles.ageVerification__btn}>
          Submit
        </button>
      </form>
      {showDisclaimer && (
        <div className={styles.disclaimer}>
          <p>Your age is below 18, so you'll be using this site as a minor. The site will be closed automatically in under 30 minutes.</p>
        </div>
      )}
    </div>
  );
}

export default AgeVerification;

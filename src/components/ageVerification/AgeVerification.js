import React, { useState } from 'react';
import styles from './styles/AgeVerification.module.css';

const AgeVerification = ({ onAgeVerified }) => {
  const [age, setAge] = useState('');
  const [error, setError] = useState('');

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

    const isMinor = ageNum < 18;
    if (isMinor) {
        alert("Your age is below 18, So you'll be using this site as a minor, The site will be closed automatically in under 30 min.");
    }
    onAgeVerified(isMinor);
  };

  return (
    <div className={styles.ageVerification}>
      <h1>Age Verification</h1>
      <p>Please enter your age to continue.</p>
      <input
        type="number"
        value={age}
        onChange={handleAgeChange}
        placeholder="Enter your age"
        className={styles.ageInput}
      />
      {error && <p className={styles.error}>{error}</p>}
      <button onClick={handleSubmit}>Continue</button>
    </div>
  );
};

export default AgeVerification;

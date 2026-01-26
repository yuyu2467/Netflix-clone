import React, { useState } from 'react';
import styles from "./styles/AgeVerification.module.css";

const AgeVerification = ({ onAgeVerified }) => {
  const [age, setAge] = useState('');

  const handleAgeChange = (e) => {
    setAge(e.target.value);
  };

  const handleSubmit = () => {
    const ageNum = parseInt(age, 10);
    if (ageNum >= 18) {
      localStorage.setItem('ageVerified', 'true');
      onAgeVerified(true, false);
    } else {
      const restriction = {
        isMinor: true,
        startTime: new Date().getTime(),
      };
      localStorage.setItem('ageRestriction', JSON.stringify(restriction));
      localStorage.setItem('ageVerified', 'true');
      onAgeVerified(true, true);
    }
  };

  return (
    <div className={styles.container}>
      <h2>Age Verification</h2>
      <p>Please enter your age to continue.</p>
      <input
        type="number"
        value={age}
        onChange={handleAgeChange}
        className={styles.input}
        placeholder="Enter your age"
      />
      <button onClick={handleSubmit} className={styles.button}>
        Submit
      </button>
    </div>
  );
};

export default AgeVerification;

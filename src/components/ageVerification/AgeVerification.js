import React, { useState } from "react";
import styles from "./AgeVerification.module.css";

const AgeVerification = ({ onAgeVerified }) => {
  const [age, setAge] = useState("");
  const [error, setError] = useState("");
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const handleAgeChange = (e) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      setAge(value);
      setError("");
    } else {
      setError("Please enter a valid age.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum <= 0) {
      setError("Please enter a valid age.");
      return;
    }
    if (ageNum < 18) {
      localStorage.setItem("ageRestriction", JSON.stringify({ isMinor: true, startTime: new Date().getTime() }));
      setShowDisclaimer(true);
    } else {
      localStorage.setItem("ageRestriction", JSON.stringify({ isMinor: false }));
      onAgeVerified();
    }
  };

  if (showDisclaimer) {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <h1>Disclaimer</h1>
          <p>Your age is below 18, so you'll be using this site as a minor. The site will be closed automatically in under 30 minutes.</p>
          <button onClick={onAgeVerified} className={styles.button}>I Understand</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>Age Verification</h1>
        <p>Please enter your age to continue.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            value={age}
            onChange={handleAgeChange}
            className={styles.input}
            placeholder="Enter your age"
            aria-label="Age"
          />
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.button}>Continue</button>
        </form>
      </div>
    </div>
  );
};

export default AgeVerification;

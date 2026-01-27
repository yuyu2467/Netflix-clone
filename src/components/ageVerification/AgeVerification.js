import React, { useState } from "react";
import styles from "./styles/AgeVerification.module.css";

const AgeVerification = ({ onAgeVerified }) => {
  const [age, setAge] = useState("");
  const [error, setError] = useState("");
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const handleAgeChange = (e) => {
    setAge(e.target.value);
  };

  const handleSubmit = () => {
    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum <= 0) {
      setError("Please enter a valid age.");
      return;
    }
    setError("");
    if (ageNum < 18) {
      setShowDisclaimer(true);
      const startTime = new Date().getTime();
      localStorage.setItem("ageRestriction", JSON.stringify({ isMinor: true, startTime }));
      setTimeout(() => {
        onAgeVerified();
      }, 5000); // 5 second delay to show the disclaimer
    } else {
      onAgeVerified();
    }
    localStorage.setItem("ageVerified", "true");
  };

  return (
    <div className={styles.container}>
      {showDisclaimer ? (
        <div className={styles.disclaimer}>
          <h2>Disclaimer</h2>
          <p>Your age is below 18, so you'll be using this site as a minor.</p>
          <p>The site will be closed automatically in under 30 minutes.</p>
        </div>
      ) : (
        <div className={styles.form}>
          <h2>Age Verification</h2>
          <p>Please enter your age to continue.</p>
          <input
            type="number"
            value={age}
            onChange={handleAgeChange}
            placeholder="Enter your age"
            className={styles.input}
          />
          <button onClick={handleSubmit} className={styles.button}>
            Submit
          </button>
          {error && <p className={styles.error}>{error}</p>}
        </div>
      )}
    </div>
  );
};

export default AgeVerification;

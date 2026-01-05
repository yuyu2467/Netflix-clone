import React, { useState } from "react";
import styles from "./AgeGate.module.css";

const AgeGate = ({ onAgeVerified }) => {
  const [age, setAge] = useState("");
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [error, setError] = useState("");

  const handleAgeChange = (e) => {
    setAge(e.target.value);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ageNum = parseInt(age, 10);

    if (isNaN(ageNum) || ageNum <= 0) {
      setError("Please enter a valid age.");
      return;
    }

    if (ageNum < 18) {
      localStorage.setItem(
        "ageRestriction",
        JSON.stringify({ isMinor: true, startTime: new Date().getTime() })
      );
      setShowDisclaimer(true);
    } else {
      localStorage.setItem(
        "ageRestriction",
        JSON.stringify({ isMinor: false })
      );
      onAgeVerified();
    }
  };

  const handleDisclaimerContinue = () => {
    onAgeVerified();
  };

  return (
    <div className={styles.container}>
      {!showDisclaimer ? (
        <form onSubmit={handleSubmit} className={styles.form}>
          <h2 className={styles.title}>Age Verification</h2>
          <p className={styles.subtitle}>Please enter your age to continue.</p>
          <input
            type="number"
            value={age}
            onChange={handleAgeChange}
            className={styles.input}
            placeholder="Your age"
            aria-label="Your age"
          />
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.button}>
            Continue
          </button>
        </form>
      ) : (
        <div className={styles.disclaimer}>
          <h2 className={styles.title}>Disclaimer</h2>
          <p className={styles.subtitle}>
            Your age is below 18, so you'll be using this site as a minor. The
            site will be closed automatically in under 30 minutes.
          </p>
          <button onClick={handleDisclaimerContinue} className={styles.button}>
            I Understand
          </button>
        </div>
      )}
    </div>
  );
};

export default AgeGate;

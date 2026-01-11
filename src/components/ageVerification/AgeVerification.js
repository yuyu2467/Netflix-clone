import React, { useState } from "react";
import styles from "./AgeVerification.module.css";

const AgeVerification = ({ onAgeVerified }) => {
  const [age, setAge] = useState("");
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (age < 18) {
      setShowDisclaimer(true);
    } else {
      localStorage.setItem("ageRestriction", JSON.stringify({ isMinor: false }));
      onAgeVerified();
    }
  };

  const handleDisclaimerConfirm = () => {
    const startTime = new Date().getTime();
    localStorage.setItem("ageRestriction", JSON.stringify({ isMinor: true, startTime }));
    onAgeVerified();
  };

  return (
    <div className={styles.container}>
      {!showDisclaimer ? (
        <form onSubmit={handleSubmit} className={styles.form}>
          <h2 className={styles.title}>Age Verification</h2>
          <p className={styles.subtitle}>Please enter your age to continue.</p>
          <div className={styles.inputGroup}>
            <label htmlFor="age" className={styles.label}>
              Your age
            </label>
            <input
              id="age"
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className={styles.input}
              placeholder="Enter your age"
              required
            />
          </div>
          <button type="submit" className={styles.button}>
            Continue
          </button>
        </form>
      ) : (
        <div className={styles.disclaimer}>
          <h2 className={styles.disclaimerTitle}>Disclaimer</h2>
          <p className={styles.disclaimerText}>
            Your age is below 18, so you'll be using this site as a minor. The
            site will be closed automatically in under 30 minutes.
          </p>
          <button onClick={handleDisclaimerConfirm} className={styles.button}>
            I Understand
          </button>
        </div>
      )}
    </div>
  );
};

export default AgeVerification;

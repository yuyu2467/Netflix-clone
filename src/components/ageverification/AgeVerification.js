import React, { useState } from "react";
import styles from "./AgeVerification.module.css";

const AgeVerification = ({ onVerified }) => {
  const [age, setAge] = useState("");
  const [error, setError] = useState("");
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const handleAgeChange = (e) => {
    const value = e.target.value;
    if (value === "" || /^[0-9\b]+$/.test(value)) {
      setAge(value);
      setError("");
    }
  };

  const handleSubmit = () => {
    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum <= 0) {
      setError("Please enter a valid age.");
      return;
    }

    if (ageNum < 18) {
      setShowDisclaimer(true);
      const startTime = new Date().getTime();
      localStorage.setItem(
        "ageRestriction",
        JSON.stringify({ isMinor: true, startTime })
      );
    } else {
      localStorage.setItem("ageVerified", "true");
      onVerified();
    }
  };

  const handleDisclaimerContinue = () => {
    localStorage.setItem("ageVerified", "true");
    onVerified();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        {!showDisclaimer ? (
          <>
            <h2>Age Verification</h2>
            <p>Please enter your age to continue.</p>
            <div className={styles.inputContainer}>
              <label htmlFor="age" className={styles.label}>
                Your age
              </label>
              <input
                type="number"
                id="age"
                value={age}
                onChange={handleAgeChange}
                className={styles.input}
                aria-label="Your age"
              />
            </div>
            {error && <p className={styles.error}>{error}</p>}
            <button onClick={handleSubmit} className={styles.button}>
              Submit
            </button>
          </>
        ) : (
          <div role="alertdialog" aria-modal="true" aria-labelledby="disclaimer-title">
            <h2 id="disclaimer-title">Disclaimer</h2>
            <p>
              Your age is below 18, So you'll be using this site as a
              minor, The site will be closed automatically in under 30 min.
            </p>
            <button
              onClick={handleDisclaimerContinue}
              className={styles.button}
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgeVerification;

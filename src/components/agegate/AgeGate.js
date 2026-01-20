import React, { useState } from "react";
import styles from "./AgeGate.module.css";

const AgeGate = ({ onAgeVerified }) => {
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
    } else {
      onAgeVerified(false);
    }
  };

  const handleDisclaimerContinue = () => {
    onAgeVerified(true);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        {!showDisclaimer ? (
          <>
            <h2>Age Verification</h2>
            <p>Please enter your age to continue.</p>
            <div className={styles.inputContainer}>
              <label htmlFor="age" className={styles.visuallyHidden}>Your age</label>
              <input
                type="number"
                id="age"
                value={age}
                onChange={handleAgeChange}
                className={styles.input}
                placeholder="Your age"
              />
              <button onClick={handleSubmit} className={styles.button}>
                Submit
              </button>
            </div>
            {error && <p className={styles.error}>{error}</p>}
          </>
        ) : (
          <>
            <h2>Disclaimer</h2>
            <p>
              Your age is below 18, so you'll be using this site as a minor.
              The site will be closed automatically in under 30 min.
            </p>
            <button
              onClick={handleDisclaimerContinue}
              className={styles.button}
            >
              Continue
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default AgeGate;

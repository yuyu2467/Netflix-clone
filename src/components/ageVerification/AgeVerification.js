import React, { useState } from "react";
import styles from "./AgeVerification.module.css";

function AgeVerification({ onAgeVerified }) {
  const [age, setAge] = useState("");
  const [error, setError] = useState("");
  const [disclaimer, setDisclaimer] = useState("");
  const [showContinue, setShowContinue] = useState(false);

  const handleAgeChange = (e) => {
    setAge(e.target.value);
  };

  const handleSubmit = () => {
    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum <= 0) {
      setError("Please enter a valid age.");
      setDisclaimer("");
      setShowContinue(false);
      return;
    }
    setError("");
    if (ageNum < 18) {
      localStorage.setItem(
        "ageRestriction",
        JSON.stringify({ isMinor: true, startTime: new Date().getTime() })
      );
      setDisclaimer(
        "You are under 18. You will be using this site as a minor, and the session will automatically close in 30 minutes."
      );
      setShowContinue(true);
    } else {
      onAgeVerified();
    }
  };

  return (
    <div className={styles.container}>
      <h2>Age Verification</h2>
      <p>Please enter your age to continue.</p>
      {!showContinue && (
        <>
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
        </>
      )}
      {error && <p className={styles.error}>{error}</p>}
      {disclaimer && <p className={styles.disclaimer}>{disclaimer}</p>}
      {showContinue && (
        <button onClick={onAgeVerified} className={styles.button}>
          Continue
        </button>
      )}
    </div>
  );
}

export default AgeVerification;

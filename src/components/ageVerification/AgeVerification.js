import React, { useState } from "react";
import styles from "./AgeVerification.module.css";

function AgeVerification({ onVerified }) {
  const [age, setAge] = useState("");
  const [error, setError] = useState("");
  const [disclaimer, setDisclaimer] = useState("");

  const handleAgeChange = (e) => {
    setAge(e.target.value);
    setError("");
    setDisclaimer("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ageNum = parseInt(age, 10);

    if (isNaN(ageNum) || ageNum <= 0) {
      setError("Please enter a valid age.");
      return;
    }

    if (ageNum < 18) {
      setDisclaimer("Your age is below 18, so you'll be using this site as a minor. The site will be closed automatically in under 30 minutes.");
      localStorage.setItem("ageRestriction", JSON.stringify({ isMinor: true, startTime: new Date().getTime() }));
    } else {
      // Clear any previous minor restriction
      localStorage.removeItem("ageRestriction");
    }

    // Set a flag to indicate verification is done
    localStorage.setItem("ageVerified", "true");

    // If there's a disclaimer, we wait for the user to acknowledge.
    // Otherwise, we can proceed immediately.
    if (ageNum >= 18) {
      onVerified();
    }
  };

  const handleContinue = () => {
    onVerified();
  };

  return (
    <div className={styles.container}>
      <div className={styles.modal}>
        <h1>Age Verification</h1>
        <p>Please enter your age to continue.</p>
        <form onSubmit={handleSubmit}>
          <div className={styles.inputContainer}>
            <label htmlFor="age" className={styles.label}>Your age</label>
            <input
              id="age"
              type="number"
              value={age}
              onChange={handleAgeChange}
              className={styles.input}
              placeholder=" "
            />
          </div>
          {error && <p className={styles.error}>{error}</p>}
          {disclaimer && <p className={styles.disclaimer}>{disclaimer}</p>}

          {disclaimer ? (
            <button type="button" onClick={handleContinue} className={styles.button}>
              I Understand, Continue
            </button>
          ) : (
            <button type="submit" className={styles.button}>
              Submit
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default AgeVerification;

import React, { useState } from "react";
import styles from "./AgeVerificationPage.module.css";

const AgeVerificationPage = ({ onAgeVerified }) => {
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

  const handleSubmit = () => {
    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum <= 0) {
      setError("Please enter a valid age.");
      return;
    }

    if (ageNum < 18) {
      localStorage.setItem("ageRestriction", JSON.stringify({ isMinor: true, startTime: new Date().getTime() }));
      setShowDisclaimer(true);
    } else {
      localStorage.setItem("ageIsVerified", "true");
      onAgeVerified();
    }
  };

  const handleDisclaimerContinue = () => {
    localStorage.setItem("ageIsVerified", "true");
    onAgeVerified();
  };

  if (showDisclaimer) {
    return (
      <div className={styles.container}>
        <div className={styles.disclaimerBox}>
          <h2>Disclaimer</h2>
          <p>You have indicated that you are a minor. Your session will be limited to 30 minutes.</p>
          <button onClick={handleDisclaimerContinue} className={styles.button}>
            I Understand
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.verificationBox}>
        <h2>Age Verification</h2>
        <p>Please enter your age to continue.</p>
        <input
          type="text"
          value={age}
          onChange={handleAgeChange}
          className={styles.input}
          placeholder="Enter your age"
          maxLength="2"
        />
        {error && <p className={styles.error}>{error}</p>}
        <button onClick={handleSubmit} className={styles.button}>
          Submit
        </button>
      </div>
    </div>
  );
};

export default AgeVerificationPage;

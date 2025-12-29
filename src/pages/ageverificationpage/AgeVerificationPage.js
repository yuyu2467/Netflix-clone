import React, { useState } from "react";
import styles from "./AgeVerificationPage.module.css";

const AgeVerificationPage = ({ onAgeVerified }) => {
  const [age, setAge] = useState("");
  const [error, setError] = useState("");

  const handleAgeChange = (e) => {
    setAge(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum <= 0) {
      setError("Please enter a valid age.");
      return;
    }
    setError("");
    onAgeVerified(ageNum);
  };

  return (
    <div className={styles.container}>
      <div className={styles.box}>
        <h1>Age Verification</h1>
        <p>Please enter your age to continue.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            value={age}
            onChange={handleAgeChange}
            className={styles.input}
            placeholder="Enter your age"
          />
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.button}>
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default AgeVerificationPage;

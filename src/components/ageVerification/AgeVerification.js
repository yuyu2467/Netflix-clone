import React, { useState } from "react";
import styles from "./styles/AgeVerification.module.css";

const AgeVerification = ({ onAgeVerified }) => {
  const [age, setAge] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const ageNum = parseInt(age, 10);

    if (isNaN(ageNum) || ageNum <= 0) {
      setError("Please enter a valid age.");
      return;
    }

    if (ageNum < 18) {
      alert("You're age is below 18, So you'll be using this site as a minor, The site will be closed automatically in under 30 min.");
    }
    onAgeVerified(ageNum);
  };

  return (
    <div className={styles.container}>
      <div className={styles.box}>
        <h2>Age Verification</h2>
        <p>Please enter your age to continue.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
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

export default AgeVerification;

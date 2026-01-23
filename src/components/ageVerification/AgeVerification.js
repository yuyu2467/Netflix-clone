import React, { useState } from 'react';
import styles from '../signin/styles/SignIn.module.css';
import modalStyles from './styles/AgeVerification.module.css';

const AgeVerification = ({ onAgeVerified }) => {
  const [age, setAge] = useState('');
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const ageNum = parseInt(age, 10);

    if (!ageNum || ageNum <= 0) {
      setError('Please enter a valid age.');
      return;
    }
    setError('');

    if (ageNum < 18) {
      setShowModal(true);
    } else {
      localStorage.setItem('ageVerified', 'true');
      onAgeVerified();
    }
  };

  const handleContinue = () => {
    const restriction = { isMinor: true, startTime: new Date().getTime() };
    localStorage.setItem('ageRestriction', JSON.stringify(restriction));
    localStorage.setItem('ageVerified', 'true');
    setShowModal(false);
    onAgeVerified();
  };

  return (
    <div className={styles.signIn}>
      <form className={styles.signIn__form} onSubmit={handleSubmit}>
        <h1>Age Verification</h1>
        {error && <div className={styles.error}>{error}</div>}
        <input
          type="number"
          placeholder="Your age"
          aria-label="Your age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <button type="submit" className={styles.signIn_btn}>
          Submit
        </button>
      </form>

      {showModal && (
        <div className={modalStyles.modalOverlay}>
          <div
            className={modalStyles.modalContent}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <h2 id="alert-dialog-title">Disclaimer</h2>
            <p id="alert-dialog-description">
              Your age is below 18, so you'll be using this site as a minor. The site will be closed automatically in under 30 minutes.
            </p>
            <button onClick={handleContinue} className={styles.signIn_btn}>
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgeVerification;

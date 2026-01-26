import React from 'react';
import styles from './styles/Disclaimer.module.css';

const Disclaimer = ({ onDisclaimerAccepted }) => {
  return (
    <div className={styles.disclaimer_container}>
      <div className={styles.disclaimer_content}>
        <h2>Disclaimer</h2>
        <p>Your age is below 18, so you'll be using this site as a minor. The site will be closed automatically in under 30 minutes.</p>
        <button className={styles.accept_button} onClick={onDisclaimerAccepted}>
          Accept
        </button>
      </div>
    </div>
  );
};

export default Disclaimer;

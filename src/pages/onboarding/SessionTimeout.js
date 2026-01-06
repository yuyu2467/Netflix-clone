import React, { useEffect, useState } from 'react';
import styles from './Onboarding.module.css';

const SessionTimeout = ({ onTimeout }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    onTimeout();
  };

  return (
    <div className={`${styles.container} ${visible ? styles.visible : ''}`}>
      <div className={styles.modal}>
        <h2>Session Expired</h2>
        <p>Your session has ended due to age restrictions. You will now be redirected to the homepage.</p>
        <button onClick={handleDismiss} className={styles.button}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default SessionTimeout;

import React from 'react';
import styles from './styles/Notification.module.css';

function Notification({ message, onClose }) {
  if (!message) {
    return null;
  }

  return (
    <div className={styles.notification} role="alert">
      <p className={styles.message}>{message}</p>
      <button
        type="button"
        className={styles.closeButton}
        onClick={onClose}
        aria-label="Dismiss message"
      >
        &times;
      </button>
    </div>
  );
}

export default Notification;

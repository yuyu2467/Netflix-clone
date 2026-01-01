import React from 'react';
import styles from './styles/Notification.module.css';

function Notification({ message, onClose }) {
  if (!message) {
    return null;
  }

  return (
    <div className={styles.notification} role="alert">
      <p className={styles.notification__message}>{message}</p>
      <button className={styles.notification__close} onClick={onClose} aria-label="Dismiss">
        &times;
      </button>
    </div>
  );
}

export default Notification;

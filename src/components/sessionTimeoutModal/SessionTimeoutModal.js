import React from 'react';
import styles from './styles/SessionTimeoutModal.module.css';

const SessionTimeoutModal = ({ show, onClose }) => {
  if (!show) {
    return null;
  }

  return (
    <div className={styles.modal_overlay}>
      <div className={styles.modal_content}>
        <h2>Session Expired</h2>
        <p>Your session has ended due to age restriction.</p>
        <button className={styles.close_button} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default SessionTimeoutModal;

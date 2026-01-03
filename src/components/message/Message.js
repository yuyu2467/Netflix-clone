import React from 'react';
import styles from './Message.module.css';

function Message({ message, onClose, type = 'error' }) {
  if (!message) {
    return null;
  }

  return (
    <div className={`${styles.message} ${styles[type]}`} role="alert">
       {message}
      <button
        type="button"
        className={styles.message__close}
        aria-label="Close message"
        onClick={onClose}
      >
        &#215;
      </button>
    </div>
  );
}

export default Message;

import React from 'react';
import styles from './styles/Message.module.css';

const Message = ({ message, onClose }) => {
  return (
    <div className={styles.message} role="alert">
      <p>{message}</p>
      <button onClick={onClose} className={styles.message__close} aria-label="Dismiss message" type="button">
        &times;
      </button>
    </div>
  );
};

export default Message;

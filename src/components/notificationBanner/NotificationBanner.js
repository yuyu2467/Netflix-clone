import React from "react";
import styles from "../signin/styles/SignIn.module.css";

const NotificationBanner = ({ message, onClose }) => {
  return (
    <div className={styles.error} role="alert">
      <p>{message}</p>
      <button
        type="button"
        className={styles.error__close}
        onClick={onClose}
        aria-label="Dismiss message"
      >
        &times;
      </button>
    </div>
  );
};

export default NotificationBanner;

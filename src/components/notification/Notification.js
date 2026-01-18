import React, { useEffect, useRef } from 'react';
import styles from '../../signin/styles/SignIn.module.css';

// Basic inline styles for the overlay, as no direct equivalent exists in the shared CSS.
// This is preferable to creating a new CSS file for a single-use component.
const overlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.75)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
};

const notificationStyle = {
  padding: '2rem',
  textAlign: 'center',
  maxWidth: '400px',
  width: '90%',
};

function SessionTimeoutNotification({ onContinue }) {
  const notificationRef = useRef(null);

  useEffect(() => {
    const focusableElements = notificationRef.current.querySelectorAll('button');
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    firstElement.focus();

    const handleKeyDown = (e) => {
      if (e.key !== 'Tab') {
        return;
      }

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    const currentRef = notificationRef.current;
    currentRef.addEventListener('keydown', handleKeyDown);

    return () => {
      currentRef.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div style={overlayStyle}>
      <div
        ref={notificationRef}
        className={styles.error}
        style={notificationStyle}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="notification-title"
      >
        <h2 id="notification-title">Session Expired</h2>
        <p>Your session has ended due to age restrictions.</p>
        <button onClick={onContinue} className={styles.signIn_btn}>
          Continue
        </button>
      </div>
    </div>
  );
}

export default SessionTimeoutNotification;

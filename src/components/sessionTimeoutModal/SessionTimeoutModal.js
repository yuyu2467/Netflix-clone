import React from 'react';
import signInStyles from '../signin/styles/SignIn.module.css';
import modalStyles from './styles/SessionTimeoutModal.module.css';

const SessionTimeoutModal = ({ show, onClose }) => {
  if (!show) {
    return null;
  }

  return (
    <div className={modalStyles.overlay} role="alertdialog" aria-modal="true" aria-labelledby="session-timeout-title">
      <div className={modalStyles.modal}>
        <h1 id="session-timeout-title" className={modalStyles.title}>Session Has Expired</h1>
        <p className={modalStyles.message}>
          Your session has ended due to age restrictions.
        </p>
        <button className={signInStyles.signIn_btn} onClick={onClose} autoFocus>
          Continue
        </button>
      </div>
    </div>
  );
};

export default SessionTimeoutModal;

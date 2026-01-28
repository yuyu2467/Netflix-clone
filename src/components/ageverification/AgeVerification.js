import React, { useState } from "react";
import styles from "./styles/AgeVerification.module.css";
import signInStyles from "../../components/signin/styles/SignIn.module.css";

function AgeVerification({ onAgeVerified }) {
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const handleYes = () => {
    localStorage.setItem("ageVerified", "true");
    onAgeVerified();
  };

  const handleNo = () => {
    setShowDisclaimer(true);
  };

  const handleDisclaimerConfirm = () => {
    const restriction = {
      isMinor: true,
      startTime: new Date().getTime(),
    };
    localStorage.setItem("ageRestriction", JSON.stringify(restriction));
    localStorage.setItem("ageVerified", "true");
    onAgeVerified();
  };

  return (
    <div className={styles.ageVerificationContainer}>
      <div className={signInStyles.signIn}>
        {!showDisclaimer ? (
          <>
            <h1>Age Verification</h1>
            <p>Are you 18 years or older?</p>
            <div className={styles.buttonContainer}>
              <button onClick={handleYes} className={signInStyles.signIn_btn}>
                Yes
              </button>
              <button onClick={handleNo} className={signInStyles.signIn_btn}>
                No
              </button>
            </div>
          </>
        ) : (
          <div className={styles.disclaimer}>
            <h2>Disclaimer</h2>
            <p>
              Your age is below 18, so you'll be using this site as a minor. The
              site will be closed automatically in under 30 minutes.
            </p>
            <button
              onClick={handleDisclaimerConfirm}
              className={signInStyles.signIn_btn}
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AgeVerification;

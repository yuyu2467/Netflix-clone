import React, { useState } from 'react';
import './AgeGate.css';

const AgeGate = ({ onVerified }) => {
  const [age, setAge] = useState('');
  const [error, setError] = useState('');
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const handleAgeChange = (e) => {
    setAge(e.target.value);
  };

  const handleSubmit = () => {
    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum <= 0) {
      setError('Please enter a valid age.');
      return;
    }
    setError('');
    if (ageNum < 18) {
      setShowDisclaimer(true);
      const startTime = new Date().getTime();
      localStorage.setItem('ageRestriction', JSON.stringify({ isMinor: true, startTime }));
    } else {
      localStorage.setItem('ageVerified', 'true');
      onVerified();
    }
  };

  const handleDisclaimerContinue = () => {
    localStorage.setItem('ageVerified', 'true');
    onVerified();
  };

  if (showDisclaimer) {
    return (
      <div className="age-gate-container">
        <div className="age-gate-disclaimer">
          <h2>Disclaimer</h2>
          <p>Your age is below 18, so you'll be using this site as a minor. The site will be closed automatically in under 30 minutes.</p>
          <button onClick={handleDisclaimerContinue}>Continue</button>
        </div>
      </div>
    );
  }

  return (
    <div className="age-gate-container">
      <div className="age-gate-box">
        <h2>Age Verification</h2>
        <p>Please enter your age to continue.</p>
        <input
          type="number"
          value={age}
          onChange={handleAgeChange}
          placeholder="Enter your age"
        />
        <button onClick={handleSubmit}>Submit</button>
        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  );
};

export default AgeGate;

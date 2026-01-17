import React, { useState } from 'react';
import './AgeGate.css';

const AgeGate = ({ onAgeVerified }) => {
  const [age, setAge] = useState('');
  const [error, setError] = useState('');
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const handleAgeChange = (e) => {
    setAge(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum <= 0) {
      setError('Please enter a valid age.');
      return;
    }
    setError('');
    if (ageNum < 18) {
      localStorage.setItem('ageRestriction', JSON.stringify({ isMinor: true, startTime: new Date().getTime() }));
      setShowDisclaimer(true);
    } else {
      localStorage.setItem('ageVerified', 'true');
      onAgeVerified();
    }
  };

  const handleDisclaimerContinue = () => {
    localStorage.setItem('ageVerified', 'true');
    onAgeVerified();
  };

  if (showDisclaimer) {
    return (
      <div className="age-gate-container">
        <div className="age-gate-disclaimer">
          <h1>Disclaimer</h1>
          <p>Your age is below 18, so you'll be using this site as a minor. The site will be closed automatically in under 30 minutes.</p>
          <button onClick={handleDisclaimerContinue}>Continue</button>
        </div>
      </div>
    );
  }

  return (
    <div className="age-gate-container">
      <div className="age-gate-box">
        <h1>Age Verification</h1>
        <p>Please enter your age to continue.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            placeholder="Your age"
            value={age}
            onChange={handleAgeChange}
            className={error ? 'input-error' : ''}
          />
          {error && <p className="error-message">{error}</p>}
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default AgeGate;

import React, { useState } from 'react';
import styles from './styles/AgeVerificationPage.module.css';

function AgeVerificationPage({ onAgeVerified }) {
    const [age, setAge] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const ageNum = parseInt(age, 10);

        if (isNaN(ageNum) || ageNum <= 0) {
            setError('Please enter a valid age.');
            return;
        }

        if (ageNum < 18) {
            alert("You're age is below 18, So you'll be using this site as a minor, The site will be closed automatically in under 30 min.");
            localStorage.setItem('ageRestriction', JSON.stringify({ isMinor: true, startTime: new Date().getTime() }));
        }

        localStorage.setItem('ageVerified', 'true');
        onAgeVerified();
    };

    return (
        <div className={styles.ageVerification}>
            <div className={styles.ageVerification__container}>
                <h1>Age Verification</h1>
                <p>Please enter your age to continue.</p>
                <form onSubmit={handleSubmit}>
                    <input
                        type="number"
                        placeholder="Your age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className={styles.ageInput}
                    />
                    {error && <p className={styles.error}>{error}</p>}
                    <button type="submit" className={styles.submitButton}>Continue</button>
                </form>
            </div>
        </div>
    );
}

export default AgeVerificationPage;

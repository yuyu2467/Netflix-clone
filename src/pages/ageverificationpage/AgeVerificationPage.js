import React, { useState } from "react";
import styles from "./styles/AgeVerificationPage.module.css";

function AgeVerificationPage({ history, onAgeVerified }) {
    const [age, setAge] = useState("");
    const [error, setError] = useState("");

    const handleAgeChange = (e) => {
        setAge(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const ageNum = parseInt(age, 10);

        if (isNaN(ageNum) || ageNum <= 0) {
            setError("Please enter a valid age.");
            return;
        }

        if (ageNum < 18) {
            alert("You're age is below 18, So you'll be using this site as a minor, The site will be closed automatically in under 30 min.");
            const restriction = {
                isMinor: true,
                startTime: new Date().getTime(),
            };
            localStorage.setItem("ageRestriction", JSON.stringify(restriction));
        }

        localStorage.setItem("ageVerified", "true");
        onAgeVerified();
        history.push("/category");
    };

    return (
        <div className={styles.container}>
            <div className={styles.box}>
                <h1>Age Verification</h1>
                <p>Please enter your age to continue.</p>
                <form onSubmit={handleSubmit}>
                    <input
                        type="number"
                        value={age}
                        onChange={handleAgeChange}
                        placeholder="Enter your age"
                        className={styles.input}
                    />
                    {error && <p className={styles.error}>{error}</p>}
                    <button type="submit" className={styles.button}>
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AgeVerificationPage;

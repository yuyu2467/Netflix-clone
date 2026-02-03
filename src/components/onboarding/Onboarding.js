import React, { useState } from 'react';
import styles from './styles/Onboarding.module.css';
import categories from '../../data/categories';

const Onboarding = ({ onComplete }) => {
    const [step, setStep] = useState(1);
    const [age, setAge] = useState('');
    const [selectedCats, setSelectedCats] = useState([]);
    const [showMinorDisclaimer, setShowMinorDisclaimer] = useState(false);

    const handleAgeSubmit = (e) => {
        e.preventDefault();
        const ageNum = parseInt(age);
        if (isNaN(ageNum)) return;

        if (ageNum < 18) {
            setShowMinorDisclaimer(true);
            const existingRestriction = localStorage.getItem("ageRestriction");
            if (!existingRestriction) {
                const restrictionData = { isMinor: true, startTime: new Date().getTime() };
                localStorage.setItem("ageRestriction", JSON.stringify(restrictionData));
            }
        } else {
            sessionStorage.setItem("ageVerified", "true");
            setStep(2);
        }
    };

    const handleDisclaimerContinue = () => {
        sessionStorage.setItem("ageVerified", "true");
        setShowMinorDisclaimer(false);
        setStep(2);
    };

    const toggleCategory = (catName) => {
        if (selectedCats.includes(catName)) {
            setSelectedCats(selectedCats.filter(c => c !== catName));
        } else {
            setSelectedCats([...selectedCats, catName]);
        }
    };

    const handleCategorySubmit = () => {
        if (selectedCats.length >= 3) {
            sessionStorage.setItem("selectedCategories", JSON.stringify(selectedCats));
            onComplete();
        }
    };

    return (
        <div className={styles.onboarding__overlay}>
            {step === 1 && !showMinorDisclaimer && (
                <div className={styles.onboarding__modal}>
                    <h1>Age Verification</h1>
                    <p>Please enter your age to continue.</p>
                    <form onSubmit={handleAgeSubmit}>
                        <input
                            type="number"
                            placeholder="Age"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            required
                            min="1"
                            max="120"
                        />
                        <button type="submit" className={styles.onboarding__btn}>Verify</button>
                    </form>
                </div>
            )}

            {showMinorDisclaimer && (
                <div className={styles.onboarding__modal}>
                    <h1>Minor Disclaimer</h1>
                    <p>Your age is below 18, So you'll be using this site as a minor, The site will be closed automatically in under 30 min.</p>
                    <button onClick={handleDisclaimerContinue} className={styles.onboarding__btn}>Continue</button>
                </div>
            )}

            {step === 2 && (
                <div className={styles.onboarding__modal}>
                    <h1>Select Categories</h1>
                    <p>Please select at least 3 categories</p>
                    <div className={styles.categories__list}>
                        {categories.map(cat => (
                            <div
                                key={cat.id}
                                className={`${styles.category__item} ${selectedCats.includes(cat.name) ? styles.selected : ''}`}
                                onClick={() => toggleCategory(cat.name)}
                            >
                                {cat.name}
                            </div>
                        ))}
                    </div>
                    <button
                        onClick={handleCategorySubmit}
                        className={styles.onboarding__btn}
                        disabled={selectedCats.length < 3}
                    >
                        Finish ({selectedCats.length}/3)
                    </button>
                </div>
            )}
        </div>
    );
};

export default Onboarding;

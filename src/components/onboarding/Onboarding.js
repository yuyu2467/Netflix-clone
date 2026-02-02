import React, { useState } from 'react';
import styles from './styles/Onboarding.module.css';
import categories from '../../data/categories';

const Onboarding = ({ onComplete }) => {
    const [step, setStep] = useState(1);
    const [age, setAge] = useState('');
    const [showDisclaimer, setShowDisclaimer] = useState(false);
    const [selectedCategories, setSelectedCategories] = useState([]);

    const handleAgeSubmit = (e) => {
        e.preventDefault();
        if (!age) return;

        const ageNum = parseInt(age);
        if (ageNum < 18) {
            setShowDisclaimer(true);
            const restrictionData = { isMinor: true, startTime: new Date().getTime() };
            sessionStorage.setItem("ageRestriction", JSON.stringify(restrictionData));
        } else {
            sessionStorage.removeItem("ageRestriction");
            setStep(2);
        }
    };

    const handleDisclaimerContinue = () => {
        setStep(2);
    };

    const toggleCategory = (catName) => {
        if (selectedCategories.includes(catName)) {
            setSelectedCategories(selectedCategories.filter(c => c !== catName));
        } else {
            setSelectedCategories([...selectedCategories, catName]);
        }
    };

    const handleCategoriesSubmit = () => {
        if (selectedCategories.length >= 3) {
            sessionStorage.setItem("ageVerified", "true");
            sessionStorage.setItem("selectedCategories", JSON.stringify(selectedCategories));
            onComplete();
        }
    };

    if (step === 1) {
        return (
            <div className={styles.overlay}>
                <div className={styles.container}>
                    {!showDisclaimer ? (
                        <form className={styles.form} onSubmit={handleAgeSubmit}>
                            <h1>Age Verification</h1>
                            <p>Please enter your age to continue.</p>
                            <input
                                type="number"
                                placeholder="Age"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                                required
                            />
                            <button type="submit" className={styles.button}>Verify</button>
                        </form>
                    ) : (
                        <div className={styles.disclaimer}>
                            <p>Your age is below 18, So you'll be using this site as a minor, The site will be closed automatically in under 30 min.</p>
                            <button onClick={handleDisclaimerContinue} className={styles.button}>Continue</button>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    if (step === 2) {
        return (
            <div className={styles.overlay}>
                <div className={styles.container}>
                    <h1>Select Categories</h1>
                    <p>Please select at least 3 categories you're interested in.</p>
                    <div className={styles.categoriesGrid}>
                        {categories.map(cat => (
                            <div
                                key={cat.id}
                                className={`${styles.categoryItem} ${selectedCategories.includes(cat.name) ? styles.selected : ''}`}
                                onClick={() => toggleCategory(cat.name)}
                            >
                                {cat.name}
                            </div>
                        ))}
                    </div>
                    <button
                        onClick={handleCategoriesSubmit}
                        className={styles.button}
                        disabled={selectedCategories.length < 3}
                    >
                        Finish
                    </button>
                </div>
            </div>
        );
    }

    return null;
};

export default Onboarding;

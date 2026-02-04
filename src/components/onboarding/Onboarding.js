import React, { useState } from 'react';
import categories from '../../data/categories';
import styles from './styles/Onboarding.module.css';

const Onboarding = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [age, setAge] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState('');

  const handleAgeSubmit = (e) => {
    e.preventDefault();
    if (!age) {
      setError('Please enter your age.');
      return;
    }
    setError('');
    if (parseInt(age) < 18) {
      setStep(2); // Show disclaimer
    } else {
      localStorage.removeItem('ageRestriction');
      setStep(3); // Go to category selection
    }
  };

  const handleDisclaimerConfirm = () => {
    const currentTime = new Date().getTime();
    const restrictionData = {
      restricted: true,
      startTime: currentTime
    };
    localStorage.setItem('ageRestriction', JSON.stringify(restrictionData));
    setStep(3);
  };

  const toggleCategory = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleCategorySubmit = () => {
    if (selectedCategories.length < 3) {
      setError('Please select at least 3 categories.');
      return;
    }
    setError('');
    sessionStorage.setItem('selectedCategories', JSON.stringify(selectedCategories));
    sessionStorage.setItem('ageVerified', 'true');
    onComplete();
  };

  return (
    <div className={styles.onboarding__overlay}>
      <div className={styles.onboarding__container}>
        {step === 1 && (
          <div className={styles.onboarding__step}>
            <h1>Age Verification</h1>
            <p>Please enter your age to continue.</p>
            <form onSubmit={handleAgeSubmit} className={styles.onboarding__form}>
              <input
                type="number"
                placeholder="Your age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                aria-label="Your age"
              />
              {error && <p className={styles.error}>{error}</p>}
              <button type="submit" className={styles.onboarding__btn}>Continue</button>
            </form>
          </div>
        )}

        {step === 2 && (
          <div className={styles.onboarding__step}>
            <h1>Disclaimer</h1>
            <p className={styles.disclaimer__text}>
              Your age is below 18, So you'll be using this site as a minor,
              The site will be closed automatically in under 30 min.
            </p>
            <button onClick={handleDisclaimerConfirm} className={styles.onboarding__btn}>
              I Understand
            </button>
          </div>
        )}

        {step === 3 && (
          <div className={styles.onboarding__step}>
            <h1>Select Categories</h1>
            <p>Select at least 3 categories you're interested in.</p>
            <div className={styles.categories__grid}>
              {categories.map(category => (
                <button
                  key={category}
                  type="button"
                  className={`${styles.category__item} ${selectedCategories.includes(category) ? styles.category__item_selected : ''}`}
                  onClick={() => toggleCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            {error && <p className={styles.error}>{error}</p>}
            <button onClick={handleCategorySubmit} className={styles.onboarding__btn}>
              Finish
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Onboarding;

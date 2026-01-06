import React, { useState, useEffect } from 'react';
import { categories } from '../../data/categories';
import styles from './Onboarding.module.css';

const CategorySelection = ({ onCategoriesSelected }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleCategoryClick = (category) => {
    const newSelection = selectedCategories.includes(category)
      ? selectedCategories.filter((c) => c !== category)
      : [...selectedCategories, category];

    setSelectedCategories(newSelection);
    if (newSelection.length >= 3) {
      setError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedCategories.length < 3) {
      setError('Please select at least 3 categories.');
    } else {
      localStorage.setItem('selectedCategories', JSON.stringify(selectedCategories));
      onCategoriesSelected();
    }
  };

  return (
    <div className={`${styles.container} ${visible ? styles.visible : ''}`}>
      <div className={styles.modal}>
        <h2>Choose Your Favorite Categories</h2>
        <p>Select at least 3 categories to personalize your experience.</p>
        <form onSubmit={handleSubmit}>
          <div className={styles.categoryGrid}>
            {categories.map((category) => (
              <div
                key={category}
                className={`${styles.categoryCard} ${selectedCategories.includes(category) ? styles.selected : ''}`}
                onClick={() => handleCategoryClick(category)}
              >
                {category}
              </div>
            ))}
          </div>
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.button}>Continue</button>
        </form>
      </div>
    </div>
  );
};

export default CategorySelection;

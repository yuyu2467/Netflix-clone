import React, { useState } from 'react';
import categories from '../../data/categories';
import styles from './CategorySelection.module.css';

const CategorySelection = ({ onCategoriesSelected }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState('');

  const handleCategoryClick = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
    if (error) {
      setError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedCategories.length < 3) {
      setError('Please select at least 3 categories.');
      return;
    }
    localStorage.setItem('selectedCategories', JSON.stringify(selectedCategories));
    onCategoriesSelected();
  };

  return (
    <div className={styles.container}>
      <div className={styles.form}>
        <h2>Choose Your Interests</h2>
        <p>Select at least 3 categories to personalize your experience.</p>
        <div className={styles.categoriesGrid}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`${styles.categoryButton} ${selectedCategories.includes(category) ? styles.selected : ''}`}
            >
              {category}
            </button>
          ))}
        </div>
        {error && <p className={styles.error}>{error}</p>}
        <button onClick={handleSubmit} className={styles.submitButton}>Continue</button>
      </div>
    </div>
  );
};

export default CategorySelection;

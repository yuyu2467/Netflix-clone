import React, { useState } from 'react';
import { categories } from '../../data/categories';
import styles from './CategoryPicker.module.css';

const CategoryPicker = ({ onCategoriesSelected }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState('');

  const handleCategoryClick = (category) => {
    setError('');
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleSubmit = () => {
    if (selectedCategories.length < 3) {
      setError('Please select at least 3 categories.');
      return;
    }
    localStorage.setItem('selectedCategories', JSON.stringify(selectedCategories));
    onCategoriesSelected();
  };

  return (
    <div className={styles.container}>
      <div className={styles.picker}>
        <h2>Choose Your Favorite Genres</h2>
        <p>Select at least 3 categories to personalize your experience.</p>
        <div className={styles.grid}>
          {categories.map(category => (
            <div
              key={category}
              className={`${styles.card} ${selectedCategories.includes(category) ? styles.selected : ''}`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </div>
          ))}
        </div>
        {error && <p className={styles.error}>{error}</p>}
        <button onClick={handleSubmit} className={styles.button}>Continue</button>
      </div>
    </div>
  );
};

export default CategoryPicker;

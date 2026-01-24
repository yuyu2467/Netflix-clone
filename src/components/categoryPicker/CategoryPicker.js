import React, { useState } from 'react';
import { categories } from '../../data/categories';
import styles from './styles/CategoryPicker.module.css';

const CategoryPicker = ({ onCategoriesSelected }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState('');

  const handleCategoryClick = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleContinue = () => {
    if (selectedCategories.length < 3) {
      setError('Please select at least 3 categories.');
      return;
    }
    setError('');
    localStorage.setItem('selectedCategories', JSON.stringify(selectedCategories));
    onCategoriesSelected();
  };

  return (
    <div className={styles.container}>
      <div className={styles.modal}>
        <h2>Choose Your Favorite Categories</h2>
        <p>Select at least 3 categories to personalize your experience.</p>
        <div className={styles.grid}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`${styles.category_btn} ${
                selectedCategories.includes(category) ? styles.selected : ''
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        {error && <p className={styles.error}>{error}</p>}
        <button onClick={handleContinue} className={`${styles.btn} ${styles.btn_primary}`}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default CategoryPicker;

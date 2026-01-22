import React, { useState } from 'react';
import styles from './CategoryPicker.module.css';

const categories = [
  'Action', 'Comedy', 'Horror', 'Romance', 'Sci-Fi', 'Thriller',
  'Drama', 'Fantasy', 'Animation', 'Documentary', 'Adventure', 'Family'
];

const CategoryPicker = ({ onCategoriesSelected }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState('');

  const handleCategoryClick = (category) => {
    const isSelected = selectedCategories.includes(category);
    if (isSelected) {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleSubmit = () => {
    if (selectedCategories.length < 3) {
      setError('Please select at least 3 categories.');
    } else {
      setError('');
      localStorage.setItem('selectedCategories', JSON.stringify(selectedCategories));
      onCategoriesSelected();
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>Choose Your Interests</h2>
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

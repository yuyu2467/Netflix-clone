import React, { useState } from 'react';
import { categories } from '../../data/categories';
import styles from './styles/CategorySelection.module.css';

const CategorySelection = ({ onCategoriesSelected }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState('');

  const handleCategoryClick = (category) => {
    const isSelected = selectedCategories.includes(category);
    if (isSelected) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleSubmit = () => {
    if (selectedCategories.length < 3) {
      setError('Please select at least 3 categories.');
      return;
    }
    localStorage.setItem('selectedCategories', JSON.stringify(selectedCategories));
    onCategoriesSelected();
    setError('');
  };

  return (
    <div className={styles.categorySelection}>
      <div className={styles.categorySelection__content}>
        <h2>Choose Your Favorite Categories</h2>
        <p>Select at least 3 categories to personalize your experience.</p>
        <div className={styles.categories}>
          {categories.map((category) => (
            <div
              key={category}
              className={`${styles.category} ${selectedCategories.includes(category) ? styles.selected : ''}`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </div>
          ))}
        </div>
        <button onClick={handleSubmit} className={styles.submitBtn}>Continue</button>
        {error && <p className={styles.error}>{error}</p>}
      </div>
    </div>
  );
};

export default CategorySelection;

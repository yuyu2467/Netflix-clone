import React, { useState } from 'react';
import styles from './styles/CategorySelection.module.css';
import categories from '../../data/categories';

function CategorySelection({ onCategoriesSelected }) {
  const [selectedCategories, setSelectedCategories] = useState([]);

  const handleCategoryClick = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleSubmit = () => {
    localStorage.setItem('selectedCategories', JSON.stringify(selectedCategories));
    onCategoriesSelected();
  };

  return (
    <div className={styles.categorySelection}>
      <h1>Choose Your Favorite Categories</h1>
      <p>Select at least 3 categories to personalize your experience.</p>
      <div className={styles.categoryGrid}>
        {categories.map((category) => (
          <div
            key={category}
            className={`${styles.categoryCard} ${
              selectedCategories.includes(category) ? styles.selected : ''
            }`}
            onClick={() => handleCategoryClick(category)}
          >
            {category}
          </div>
        ))}
      </div>
      <button
        className={styles.categorySelection__btn}
        onClick={handleSubmit}
        disabled={selectedCategories.length < 3}
      >
        Continue
      </button>
    </div>
  );
}

export default CategorySelection;

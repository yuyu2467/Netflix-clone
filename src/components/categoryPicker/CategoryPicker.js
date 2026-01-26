import React, { useState } from 'react';
import { categories } from '../../data/categories';
import styles from './styles/CategoryPicker.module.css';

const CategoryPicker = ({ onCategoriesSelected }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);

  const handleCategoryClick = (category) => {
    const isSelected = selectedCategories.includes(category.value);
    if (isSelected) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category.value));
    } else {
      setSelectedCategories([...selectedCategories, category.value]);
    }
  };

  const handleSubmit = () => {
    if (selectedCategories.length >= 3) {
      localStorage.setItem('selectedCategories', JSON.stringify(selectedCategories));
      onCategoriesSelected();
    } else {
      alert('Please select at least 3 categories.');
    }
  };

  return (
    <div className={styles.container}>
      <h2>Choose Your Favorite Categories</h2>
      <p>Select at least 3 categories to personalize your experience.</p>
      <div className={styles.category_grid}>
        {categories.map((category) => (
          <div
            key={category.id}
            className={`${styles.category_card} ${
              selectedCategories.includes(category.value) ? styles.selected : ''
            }`}
            onClick={() => handleCategoryClick(category)}
          >
            {category.name}
          </div>
        ))}
      </div>
      <button onClick={handleSubmit} className={styles.button}>
        Continue
      </button>
    </div>
  );
};

export default CategoryPicker;

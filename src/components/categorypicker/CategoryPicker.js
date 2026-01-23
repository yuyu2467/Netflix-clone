import React, { useState } from 'react';
import styles from '../signin/styles/SignIn.module.css';
import categoryStyles from './styles/CategoryPicker.module.css';
import { categories } from '../../data/categories';

const CategoryPicker = ({ onCategoriesSelected }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState('');

  const handleCategoryClick = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedCategories.length < 3) {
      setError('Please select at least 3 categories.');
    } else {
      setError('');
      localStorage.setItem('selectedCategories', JSON.stringify(selectedCategories));
      onCategoriesSelected();
    }
  };

  return (
    <div className={styles.signIn}>
      <div className={styles.signIn__form}>
        <h1>Select Your Favorite Categories</h1>
        {error && <div className={styles.error}>{error}</div>}
        <div className={categoryStyles.categoryContainer}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`${categoryStyles.categoryButton} ${
                selectedCategories.includes(category) ? categoryStyles.categoryButtonSelected : ''
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <button onClick={handleSubmit} className={styles.signIn_btn}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default CategoryPicker;

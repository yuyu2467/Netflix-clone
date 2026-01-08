import React, { useState } from 'react';
import categories from '../../data/categories';
import styles from './styles/Categories.module.css';

const Categories = ({ onCategoriesSelected }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);

  const handleCategoryClick = (category) => {
    if (selectedCategories.includes(category.id)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category.id));
    } else {
      setSelectedCategories([...selectedCategories, category.id]);
    }
  };

  const handleSubmit = () => {
    if (selectedCategories.length >= 3) {
      onCategoriesSelected(selectedCategories);
    } else {
      alert('Please select at least 3 categories.');
    }
  };

  return (
    <div className={styles.categories}>
      <h1>Select Your Favorite Categories</h1>
      <p>Select at least 3 categories to personalize your experience.</p>
      <div className={styles.categoryList}>
        {categories.map((category) => (
          <div
            key={category.id}
            className={`${styles.category} ${selectedCategories.includes(category.id) ? styles.selected : ''}`}
            onClick={() => handleCategoryClick(category)}
          >
            {category.name}
          </div>
        ))}
      </div>
      <button onClick={handleSubmit} disabled={selectedCategories.length < 3}>
        Continue
      </button>
    </div>
  );
};

export default Categories;

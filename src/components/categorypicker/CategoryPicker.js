import React, { useState } from 'react';
import styles from './CategoryPicker.module.css';

const categories = [
  'Action', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'Thriller', 'Western', 'Sci-Fi'
];

const CategoryPicker = ({ onCategoriesSelected }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState('');

  const toggleCategory = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
    setError('');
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
        <h2>Choose Your Interests</h2>
        <p>Select at least 3 categories to personalize your experience.</p>
        <div className={styles.grid}>
          {categories.map(category => (
            <button
              key={category}
              className={`${styles.category} ${selectedCategories.includes(category) ? styles.selected : ''}`}
              onClick={() => toggleCategory(category)}
              aria-pressed={selectedCategories.includes(category)}
            >
              {category}
            </button>
          ))}
        </div>
        {error && <p className={styles.error}>{error}</p>}
        <button
          onClick={handleSubmit}
          className={styles.button}
          disabled={selectedCategories.length < 3}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default CategoryPicker;

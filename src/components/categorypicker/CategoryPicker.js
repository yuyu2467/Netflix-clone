import React, { useState } from 'react';
import './CategoryPicker.css';

const categories = [
  "Action", "Comedy", "Horror", "Romance", "Sci-Fi", "Thriller",
  "Drama", "Fantasy", "Animation", "Family", "Adventure", "Crime"
];

const CategoryPicker = ({ onCategoriesSelected }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState('');

  const handleCategoryClick = (category) => {
    const newSelectedCategories = selectedCategories.includes(category)
      ? selectedCategories.filter(c => c !== category)
      : [...selectedCategories, category];
    setSelectedCategories(newSelectedCategories);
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
    <div className="category-picker-container">
      <div className="category-picker-box">
        <h1>Choose Your Interests</h1>
        <p>Select at least 3 categories to personalize your experience.</p>
        <div className="categories-grid">
          {categories.map(category => (
            <div
              key={category}
              className={`category-item ${selectedCategories.includes(category) ? 'selected' : ''}`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </div>
          ))}
        </div>
        {error && <p className="error-message">{error}</p>}
        <button onClick={handleSubmit}>Continue</button>
      </div>
    </div>
  );
};

export default CategoryPicker;

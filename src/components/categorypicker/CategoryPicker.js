import React, { useState } from 'react';
import './CategoryPicker.css';

const categories = [
  'Action',
  'Comedy',
  'Horror',
  'Romance',
  'Sci-Fi',
  'Thriller',
  'Drama',
  'Fantasy',
  'Animation',
  'Documentary',
];

const CategoryPicker = ({ onCategoriesSelected }) => {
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
    } else {
      setError('');
      localStorage.setItem('selectedCategories', JSON.stringify(selectedCategories));
      onCategoriesSelected();
    }
  };

  return (
    <div className="category-picker-container">
      <div className="category-picker-box">
        <h2>Choose Your Favorite Categories</h2>
        <p>Select at least 3 categories to personalize your experience.</p>
        <div className="categories-grid">
          {categories.map((category) => (
            <div
              key={category}
              className={`category-item ${selectedCategories.includes(category) ? 'selected' : ''}`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </div>
          ))}
        </div>
        <button onClick={handleSubmit}>Continue</button>
        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  );
};

export default CategoryPicker;

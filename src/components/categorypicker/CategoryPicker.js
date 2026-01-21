import React, { useState } from "react";
import styles from "./CategoryPicker.module.css";

const categories = [
  "Action",
  "Horror",
  "Comedy",
  "Top Rated",
  "Netflix Originals",
  "Romance",
  "Trending",
  "Documentaries",
];

const CategoryPicker = ({ onCategoriesSelected }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState("");

  const handleCategoryClick = (category) => {
    const isSelected = selectedCategories.includes(category);
    if (isSelected) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
    setError("");
  };

  const handleSubmit = () => {
    if (selectedCategories.length < 3) {
      setError("Please select at least 3 categories.");
    } else {
      localStorage.setItem(
        "selectedCategories",
        JSON.stringify(selectedCategories)
      );
      onCategoriesSelected();
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.picker}>
        <h2>Choose Your Interests</h2>
        <p>Select at least 3 categories to personalize your experience.</p>
        <div className={styles.grid}>
          {categories.map((category) => (
            <button
              key={category}
              className={`${styles.card} ${
                selectedCategories.includes(category) ? styles.selected : ""
              }`}
              onClick={() => handleCategoryClick(category)}
              aria-pressed={selectedCategories.includes(category)}
            >
              {category}
            </button>
          ))}
        </div>
        {error && <p className={styles.error}>{error}</p>}
        <button onClick={handleSubmit} className={styles.button}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default CategoryPicker;

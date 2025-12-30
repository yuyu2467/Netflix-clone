import React, { useState } from "react";
import styles from "./styles/CategorySelection.module.css";
import categories from "../../data/categories";

const CategorySelection = ({ onCategoriesSelected }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState("");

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
      setError("Please select at least 3 categories.");
      return;
    }

    onCategoriesSelected(selectedCategories);
  };

  return (
    <div className={styles.container}>
      <div className={styles.box}>
        <h2>Select Your Favorite Categories</h2>
        <p>Choose at least 3 categories to personalize your experience.</p>
        <div className={styles.categories}>
          {categories.map((category) => (
            <div
              key={category}
              className={`${styles.category} ${
                selectedCategories.includes(category) ? styles.selected : ""
              }`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </div>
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

export default CategorySelection;

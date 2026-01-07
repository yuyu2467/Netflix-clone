import React, { useState } from "react";
import categories from "../../data/categories";
import styles from "./CategorySelection.module.css";

function CategorySelection({ onSelectionComplete }) {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const minSelection = 3;

  const handleCategoryClick = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleContinue = () => {
    if (selectedCategories.length >= minSelection) {
      localStorage.setItem("selectedCategories", JSON.stringify(selectedCategories));
      localStorage.setItem("categoriesSelected", "true");
      onSelectionComplete();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.modal}>
        <h1>Choose Your Interests</h1>
        <p>Select at least {minSelection} categories to personalize your experience.</p>
        <div className={styles.grid}>
          {categories.map((category) => (
            <div
              key={category}
              className={`${styles.card} ${
                selectedCategories.includes(category) ? styles.selected : ""
              }`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </div>
          ))}
        </div>
        <button
          onClick={handleContinue}
          className={styles.button}
          disabled={selectedCategories.length < minSelection}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default CategorySelection;

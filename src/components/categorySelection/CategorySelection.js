import React, { useState } from "react";
import categories from "../../data/categories";
import styles from "./CategorySelection.module.css";

const CategorySelection = ({ onCategoriesSelected }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState("");

  const handleCategoryClick = (category) => {
    setError("");
    setSelectedCategories((prev) => {
      if (prev.includes(category)) {
        return prev.filter((c) => c !== category);
      } else {
        return [...prev, category];
      }
    });
  };

  const handleSubmit = () => {
    if (selectedCategories.length < 3) {
      setError("Please select at least 3 categories.");
    } else {
      localStorage.setItem("selectedCategories", JSON.stringify(selectedCategories));
      onCategoriesSelected();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>Choose Your Interests</h1>
        <p>Select at least 3 categories to personalize your experience.</p>
        <div className={styles.grid}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`${styles.categoryButton} ${
                selectedCategories.includes(category) ? styles.selected : ""
              }`}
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

export default CategorySelection;

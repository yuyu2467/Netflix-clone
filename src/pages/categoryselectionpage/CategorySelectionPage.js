import React, { useState } from "react";
import { categories } from "../../data/categories";
import styles from "./CategorySelectionPage.module.css";

const CategorySelectionPage = ({ onCategoriesSelected }) => {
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
      localStorage.setItem("categoriesAreSelected", "true");
      localStorage.setItem("userCategories", JSON.stringify(selectedCategories));
      onCategoriesSelected();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.selectionBox}>
        <h2>Choose Your Favorite Categories</h2>
        <p>Select at least 3 to personalize your experience.</p>
        <div className={styles.categoriesGrid}>
          {categories.map((category) => (
            <div
              key={category}
              className={`${styles.categoryCard} ${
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

export default CategorySelectionPage;

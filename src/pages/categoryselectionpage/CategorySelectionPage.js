import React, { useState } from "react";
import { categories } from "../../data/categories";
import styles from "./CategorySelectionPage.module.css";

const CategorySelectionPage = ({ onCategoriesSelected }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState("");

  const handleCategoryClick = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleSubmit = () => {
    if (selectedCategories.length < 3) {
      setError("Please select at least 3 categories.");
      return;
    }
    setError("");
    onCategoriesSelected(selectedCategories);
  };

  return (
    <div className={styles.container}>
      <div className={styles.box}>
        <h1>Select Your Favorite Categories</h1>
        <p>Select at least 3 categories to personalize your experience.</p>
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

export default CategorySelectionPage;

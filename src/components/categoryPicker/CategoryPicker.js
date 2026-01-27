import React, { useState } from "react";
import { categories } from "../../data/categories";
import styles from "./styles/CategoryPicker.module.css";

const CategoryPicker = ({ onCategoriesSelected }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState("");

  const handleCategoryClick = (category) => {
    const isSelected = selectedCategories.includes(category);
    if (isSelected) {
      setSelectedCategories(
        selectedCategories.filter((item) => item !== category)
      );
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleSubmit = () => {
    if (selectedCategories.length < 3) {
      setError("Please select at least 3 categories.");
      return;
    }
    setError("");
    localStorage.setItem(
      "selectedCategories",
      JSON.stringify(selectedCategories)
    );
    onCategoriesSelected();
  };

  return (
    <div className={styles.container}>
      <div className={styles.picker}>
        <h2>Choose Your Favorite Categories</h2>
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
        <button onClick={handleSubmit} className={styles.button}>
          Continue
        </button>
        {error && <p className={styles.error}>{error}</p>}
      </div>
    </div>
  );
};

export default CategoryPicker;

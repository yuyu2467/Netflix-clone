import React, { useState } from "react";
import categories from "../../data/categories";
import styles from "./CategorySelection.module.css";

const CategorySelection = ({ onCategoriesSelected }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState("");

  const handleCategoryClick = (category) => {
    const isSelected = selectedCategories.find(
      (selected) => selected.id === category.id
    );

    if (isSelected) {
      setSelectedCategories(
        selectedCategories.filter((selected) => selected.id !== category.id)
      );
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedCategories.length < 3) {
      setError("Please select at least 3 categories.");
      return;
    }
    localStorage.setItem(
      "selectedCategories",
      JSON.stringify(selectedCategories)
    );
    onCategoriesSelected();
  };

  return (
    <div className={styles.container}>
      <div className={styles.form}>
        <h2 className={styles.title}>Choose Your Interests</h2>
        <p className={styles.subtitle}>
          Select at least 3 categories to personalize your experience.
        </p>
        <div className={styles.categories}>
          {categories.map((category) => (
            <div
              key={category.id}
              className={`${styles.category} ${
                selectedCategories.find(
                  (selected) => selected.id === category.id
                )
                  ? styles.selected
                  : ""
              }`}
              onClick={() => handleCategoryClick(category)}
            >
              {category.name}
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

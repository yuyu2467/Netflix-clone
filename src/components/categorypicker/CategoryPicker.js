import React, { useState } from "react";
import styles from "./styles/CategoryPicker.module.css";
import signInStyles from "../../components/signin/styles/SignIn.module.css";
import categories from "../../data/categories";

function CategoryPicker({ onCategoriesSelected }) {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState("");

  const handleSelectCategory = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleContinue = () => {
    if (selectedCategories.length < 3) {
      setError("Please select at least 3 categories.");
    } else {
      setError("");
      localStorage.setItem(
        "selectedCategories",
        JSON.stringify(selectedCategories)
      );
      onCategoriesSelected();
    }
  };

  return (
    <div className={styles.categoryPickerContainer}>
      <div className={signInStyles.signIn}>
        <h1>Choose Your Favorite Categories</h1>
        <p>Select at least 3 categories to personalize your experience.</p>
        {error && <p className={signInStyles.error}>{error}</p>}
        <div className={styles.categoriesGrid}>
          {categories.map((category) => (
            <button
              key={category}
              className={`${styles.categoryButton} ${
                selectedCategories.includes(category)
                  ? styles.selected
                  : ""
              }`}
              onClick={() => handleSelectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <button onClick={handleContinue} className={signInStyles.signIn_btn}>
          Continue
        </button>
      </div>
    </div>
  );
}

export default CategoryPicker;

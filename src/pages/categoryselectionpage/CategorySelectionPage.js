import React, { useState } from 'react';
import { categories } from '../../data/categories';
import styles from './styles/CategorySelectionPage.module.css';

function CategorySelectionPage({ onCategoriesSelected }) {
    const [selectedCategories, setSelectedCategories] = useState([]);

    const handleCategoryClick = (category) => {
        setSelectedCategories(prev =>
            prev.includes(category)
                ? prev.filter(c => c !== category)
                : [...prev, category]
        );
    };

    const handleSubmit = () => {
        if (selectedCategories.length < 3) {
            alert('Please select at least 3 categories.');
            return;
        }
        localStorage.setItem('selectedCategories', JSON.stringify(selectedCategories));
        localStorage.setItem('categoriesSelected', 'true');
        onCategoriesSelected();
    };

    return (
        <div className={styles.categorySelection}>
            <div className={styles.categorySelection__container}>
                <h1>Choose Your Interests</h1>
                <p>Select at least 3 categories to personalize your experience.</p>
                <div className={styles.categories}>
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => handleCategoryClick(category)}
                            className={`${styles.categoryButton} ${selectedCategories.includes(category) ? styles.selected : ''}`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
                <button
                    onClick={handleSubmit}
                    disabled={selectedCategories.length < 3}
                    className={styles.submitButton}
                >
                    Continue
                </button>
            </div>
        </div>
    );
}

export default CategorySelectionPage;

import React, { useState, useEffect } from "react";
import { useHistory } from "react-router-dom";
import Nav from "../../components/navbar/Nav";
import axios, { requests } from "../../axios";
import styles from "./styles/CategoryPage.module.css";
import MovieCard from "../../components/moviecard/MovieCard";
import categories from "../../data/categories";

function CategoryPage({ type, genre, onCategoriesSelected }) {
    const [movies, setMovies] = useState([]);
    const [page, setPage] = useState(1);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const history = useHistory();

    useEffect(() => {
        if (type) {
            async function fetchMovies() {
                try {
                    const res = await axios.get(`${requests[props.type]}&page=${page}`);
                    setMovies([...movies, ...res.data.results]);
                } catch (err) {
                    console.log(err);
                }
            }
            fetchMovies();
        }
    }, [page, movies, props.type]);

    const handleScroll = (e) => {
        const { scrollTop, clientHeight, scrollHeight } = e.currentTarget;
        const scrolledToBottom = Math.floor(scrollHeight - scrollTop) === clientHeight || Math.ceil(scrollHeight - scrollTop) === clientHeight;
        if (scrolledToBottom) {
            setPage(page + 1);
        }
    };

    const handleCategoryClick = (category) => {
        const isSelected = selectedCategories.includes(category.id);
        if (isSelected) {
            setSelectedCategories(selectedCategories.filter((c) => c !== category.id));
        } else {
            setSelectedCategories([...selectedCategories, category.id]);
        }
    };

    const handleContinue = () => {
        if (selectedCategories.length >= 3) {
            localStorage.setItem("selectedCategories", JSON.stringify(selectedCategories));
            if (onCategoriesSelected) {
                onCategoriesSelected();
            }
            history.push("/signIn");
        }
    };

    if (!type) {
        return (
            <div className={styles.selectionContainer}>
                <h1>Choose your favorite categories</h1>
                <p>Select at least 3 categories to continue.</p>
                <div className={styles.categoryGrid}>
                    {categories.map((category) => (
                        <div
                            key={category.id}
                            className={`${styles.categoryCard} ${selectedCategories.includes(category.id) ? styles.selected : ""}`}
                            onClick={() => handleCategoryClick(category)}
                        >
                            {category.name}
                        </div>
                    ))}
                </div>
                <button
                    onClick={handleContinue}
                    disabled={selectedCategories.length < 3}
                    className={styles.continueButton}
                >
                    Continue
                </button>
            </div>
        );
    }

    return (
        <div className={styles.CategoryPage}>
            <Nav />
            <h1 className={styles.category}>{genre}</h1>
            <div className={styles.movies__container} onScroll={handleScroll}>
                {movies && movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
}

export default CategoryPage;

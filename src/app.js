import React, { useContext, useState, useEffect } from "react";
import { Route, Switch, Redirect } from "react-router-dom";
import "./App.css";
import MoviesPage from "./pages/moviespage/MoviesPage";
import HomePage from "./pages/homepage/HomePage";
import CategoryPage from "./pages/categorypage/CategoryPage";
import SignInPage from "./pages/signinpage/SignInPage";
import { UserContext } from "./contexts/UserContext";
import auth from "./firebase/firebaseConfig";
import AgeVerification from "./components/ageVerification/AgeVerification";
import Categories from "./components/categories/Categories";

function App() {
  const user = useContext(UserContext);
  const [ageVerified, setAgeVerified] = useState(localStorage.getItem('ageVerified'));
  const [categoriesSelected, setCategoriesSelected] = useState(localStorage.getItem('selectedCategories'));

  useEffect(() => {
    const checkRestriction = () => {
      const restrictionData = localStorage.getItem("ageRestriction");
      if (restrictionData) {
        const { startTime } = JSON.parse(restrictionData);
        const currentTime = new Date().getTime();
        const timeElapsed = currentTime - startTime;
        const thirtyMinutes = 30 * 60 * 1000;

        if (timeElapsed >= thirtyMinutes) {
          alert("Your session has ended due to age restriction.");
          localStorage.removeItem("ageRestriction");
          localStorage.removeItem("ageVerified");
          localStorage.removeItem("selectedCategories");
          auth.signOut();
        } else {
          const timeLeft = thirtyMinutes - timeElapsed;
          setTimeout(() => {
            alert("Your session has ended due to age restriction.");
            localStorage.removeItem("ageRestriction");
            localStorage.removeItem("ageVerified");
            localStorage.removeItem("selectedCategories");
            auth.signOut();
          }, timeLeft);
        }
      }
    };

    checkRestriction();
    const interval = setInterval(checkRestriction, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleAgeVerified = (isMinor) => {
    localStorage.setItem('ageVerified', 'true');
    setAgeVerified(true);
    if (isMinor) {
      localStorage.setItem('ageRestriction', JSON.stringify({ isMinor: true, startTime: new Date().getTime() }));
    }
  };

  const handleCategoriesSelected = (selectedCategories) => {
    localStorage.setItem('selectedCategories', JSON.stringify(selectedCategories));
    setCategoriesSelected(true);
  };

  if (!ageVerified) {
    return <AgeVerification onAgeVerified={handleAgeVerified} />;
  }

  if (!categoriesSelected) {
    return <Categories onCategoriesSelected={handleCategoriesSelected} />;
  }

  return (
    <div>
      <Switch>
        {!user ?
          <>
            <Route path="/" exact component={HomePage} />
            <Route path="/signIn" exact render={(routeProps) => <SignInPage {...routeProps} method="signIn" />} />
            <Route path="/signUp" exact render={(routeProps) => <SignInPage {...routeProps} method="signUp" />} />
            <Redirect to="/" />
          </>
          :
          <>
            <Route path="/movies" exact component={MoviesPage} />
            <Route path="/category/action" exact render={(routeProps) => <CategoryPage {...routeProps} type="fetchActionMovies" genre="Action Movies" />} />
            <Route path="/category/horror" exact render={(routeProps) => <CategoryPage {...routeProps} type="fetchHorrorMovies" genre="Horror Movies" />} />
            <Route path="/category/comedy" exact render={(routeProps) => <CategoryPage {...routeProps} type="fetchComedyMovies" genre="ComedyMovies" />} />
            <Route path="/category/top_rated" exact render={(routeProps) => <CategoryPage {...routeProps} type="fetchTopRated" genre="Top Rated" />} />
            <Route path="/category/netflix_originals" exact render={(routeProps) => <CategoryPage {...routeProps} type="fetchNetflixOriginals" genre="Netflix Originals" />} />
            <Route path="/category/romance" exact render={(routeProps) => <CategoryPage {...routeProps} type="fetchRomanceMovies" genre="Romance Movies" />} />
            <Route path="/category/trending" exact render={(routeProps) => <CategoryPage {...routeProps} type="fetchTrending" genre="Trending" />} />
            <Route path="/category/documentaries" exact render={(routeProps) => <CategoryPage {...routeProps} type="fetchDocumentaries" genre="Documentaries" />} />
            <Redirect to="/movies" />
          </>
        }
      </Switch>
    </div>
  )
}


export default App;

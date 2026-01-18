import React, { useState, useContext, useEffect } from "react";
import { Route, Switch, Redirect } from "react-router-dom";
import "./App.css";
import MoviesPage from "./pages/moviespage/MoviesPage";
import HomePage from "./pages/homepage/HomePage";
import CategoryPage from "./pages/categorypage/CategoryPage";
import SignInPage from "./pages/signinpage/SignInPage";
import AgeVerification from "./components/ageverification/AgeVerification";
import CategoryPicker from "./components/categorypicker/CategoryPicker";
import { UserContext } from "./contexts/UserContext";
import auth from "./firebase/firebaseConfig";

function App() {
  const [ageVerified, setAgeVerified] = useState(localStorage.getItem('ageVerified') === 'true');
  const [categoriesSelected, setCategoriesSelected] = useState(!!localStorage.getItem('selectedCategories'));
  const user = useContext(UserContext);

  useEffect(() => {
    if (!ageVerified || !categoriesSelected) return;

    const checkRestriction = () => {
      const restrictionData = localStorage.getItem("ageRestriction");
      if (restrictionData) {
        const { isMinor, startTime } = JSON.parse(restrictionData);
        if (!isMinor) return;

        const currentTime = new Date().getTime();
        const timeElapsed = currentTime - startTime;
        const thirtyMinutes = 30 * 60 * 1000;

        if (timeElapsed >= thirtyMinutes) {
          alert("Your session has ended due to age restriction.");
          localStorage.removeItem("ageRestriction");
          localStorage.removeItem("ageVerified");
          localStorage.removeItem("selectedCategories");
          auth.signOut();
          window.location.href = '/';
        }
      }
    };

    checkRestriction();
    const interval = setInterval(checkRestriction, 60000); // Check every minute
    const restrictionData = localStorage.getItem("ageRestriction");

    if (restrictionData && JSON.parse(restrictionData).isMinor) {
        const { startTime } = JSON.parse(restrictionData);
        const thirtyMinutes = 30 * 60 * 1000;
        const timeElapsed = new Date().getTime() - startTime;
        const timeLeft = thirtyMinutes - timeElapsed;

        if (timeLeft > 0) {
            const timeout = setTimeout(() => {
                alert("Your session has ended due to age restriction.");
                localStorage.removeItem("ageRestriction");
                localStorage.removeItem("ageVerified");
                localStorage.removeItem("selectedCategories");
                auth.signOut();
                window.location.href = '/';
            }, timeLeft);
            return () => clearTimeout(timeout);
        }
    }

    return () => clearInterval(interval);
  }, [ageVerified, categoriesSelected]);

  if (!ageVerified) {
    return <AgeVerification onAgeVerified={() => setAgeVerified(true)} />;
  }

  if (!categoriesSelected) {
    return <CategoryPicker onCategoriesSelected={() => setCategoriesSelected(true)} />;
  }

  return (
    <div>
      <Switch>
        {!user ? (
          <>
            <Route path="/" exact component={HomePage} />
            <Route path="/signIn" exact render={(routeProps) => <SignInPage {...routeProps} method="signIn" />} />
            <Route path="/signUp" exact render={(routeProps) => <SignInPage {...routeProps} method="signUp" />} />
            <Redirect to="/" />
          </>
        ) : (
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
        )}
      </Switch>
    </div>
  );
}


export default App;

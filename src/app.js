import React, { useState, useContext, useEffect } from "react";
import { Route, Switch, Redirect } from "react-router-dom";
import "./App.css";
import MoviesPage from "./pages/moviespage/MoviesPage";
import HomePage from "./pages/homepage/HomePage";
import CategoryPage from "./pages/categorypage/CategoryPage";
import SignInPage from "./pages/signinpage/SignInPage";
import AgeVerification from "./components/ageVerification/AgeVerification";
import CategorySelection from "./components/categorySelection/CategorySelection";
import { UserContext } from "./contexts/UserContext";
import auth from "./firebase/firebaseConfig";

function App() {
  const user = useContext(UserContext);
  const [ageVerified, setAgeVerified] = useState(localStorage.getItem("ageVerified") === "true");
  const [categoriesSelected, setCategoriesSelected] = useState(localStorage.getItem("categoriesSelected") === "true");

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
          localStorage.clear(); // Clears everything for the minor
          auth.signOut().then(() => window.location.reload());
        } else {
          const timeLeft = thirtyMinutes - timeElapsed;
          const timer = setTimeout(() => {
            alert("Your session has ended due to age restriction.");
            localStorage.clear();
            auth.signOut().then(() => window.location.reload());
          }, timeLeft);
          return () => clearTimeout(timer);
        }
      }
    };

    const interval = setInterval(checkRestriction, 60000);
    checkRestriction();
    return () => clearInterval(interval);
  }, [user]);

  const handleAgeVerified = () => {
    setAgeVerified(true);
  };

  const handleCategoriesSelected = () => {
    setCategoriesSelected(true);
  };

  if (!ageVerified) {
    return <AgeVerification onVerified={handleAgeVerified} />;
  }

  if (!categoriesSelected) {
    return <CategorySelection onSelectionComplete={handleCategoriesSelected} />;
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

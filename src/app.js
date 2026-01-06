import React, { useContext, useState, useEffect } from "react";
import { Route, Switch, Redirect } from "react-router-dom";
import "./App.css";
import MoviesPage from "./pages/moviespage/MoviesPage";
import HomePage from "./pages/homepage/HomePage";
import CategoryPage from "./pages/categorypage/CategoryPage";
import SignInPage from "./pages/signinpage/SignInPage";
import AgeVerification from "./pages/onboarding/AgeVerification";
import CategorySelection from "./pages/onboarding/CategorySelection";
import SessionTimeout from "./pages/onboarding/SessionTimeout";
import { UserContext } from "./contexts/UserContext";
import auth from "./firebase/firebaseConfig";

function App() {
  const user = useContext(UserContext);
  const [needsAgeVerification, setNeedsAgeVerification] = useState(() => !localStorage.getItem('ageVerified'));
  const [needsCategorySelection, setNeedsCategorySelection] = useState(() => !localStorage.getItem('selectedCategories'));
  const [sessionExpired, setSessionExpired] = useState(false);

  useEffect(() => {
    const restrictionData = JSON.parse(localStorage.getItem("ageRestriction"));
    if (restrictionData && restrictionData.isMinor) {
      const thirtyMinutes = 30 * 60 * 1000;
      const sessionTimeout = setTimeout(() => {
        setSessionExpired(true);
      }, thirtyMinutes);

      return () => clearTimeout(sessionTimeout);
    }
  }, []);

  const handleAgeVerified = () => {
    localStorage.setItem('ageVerified', 'true');
    setNeedsAgeVerification(false);
  };

  const handleCategoriesSelected = () => {
    setNeedsCategorySelection(false);
  };

  const handleTimeout = () => {
    auth.signOut().then(() => {
      localStorage.removeItem("ageRestriction");
      localStorage.removeItem("selectedCategories");
      localStorage.removeItem("ageVerified");
      window.location.href = "/";
    });
  };

  if (sessionExpired) {
    return <SessionTimeout onTimeout={handleTimeout} />;
  }

  if (needsAgeVerification) {
    return <AgeVerification onAgeVerified={handleAgeVerified} />;
  }

  if (needsCategorySelection) {
    return <CategorySelection onCategoriesSelected={handleCategoriesSelected} />;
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
            <Route path="/category/netflix_originals" exact render={(route...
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

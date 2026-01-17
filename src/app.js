import React, { useContext, useState, useEffect } from "react";
import { Route, Switch, Redirect } from "react-router-dom";
import "./App.css";
import MoviesPage from "./pages/moviespage/MoviesPage";
import HomePage from "./pages/homepage/HomePage";
import CategoryPage from "./pages/categorypage/CategoryPage";
import SignInPage from "./pages/signinpage/SignInPage";
import { UserContext } from "./contexts/UserContext";
import auth from "./firebase/firebaseConfig";
import AgeGate from "./components/agegate/AgeGate";
import CategoryPicker from "./components/categorypicker/CategoryPicker";

function App() {
  let user = useContext(UserContext);
  const [ageVerified, setAgeVerified] = useState(localStorage.getItem('ageVerified') === 'true');
  const [categoriesSelected, setCategoriesSelected] = useState(!!localStorage.getItem('selectedCategories'));

  useEffect(() => {
    let sessionTimeout;
    const checkRestriction = () => {
      const restrictionData = localStorage.getItem("ageRestriction");
      if (restrictionData) {
        const { isMinor, startTime } = JSON.parse(restrictionData);
        if (isMinor) {
          const currentTime = new Date().getTime();
          const timeElapsed = currentTime - startTime;
          const thirtyMinutes = 30 * 60 * 1000;

          if (timeElapsed >= thirtyMinutes) {
            alert("Your 30-minute session has ended due to age restrictions.");
            localStorage.removeItem("ageRestriction");
            localStorage.removeItem("ageVerified");
            auth.signOut();
            window.location.href = '/';
          } else {
            const timeLeft = thirtyMinutes - timeElapsed;
            sessionTimeout = setTimeout(() => {
              alert("Your 30-minute session has ended due to age restrictions.");
              localStorage.removeItem("ageRestriction");
              localStorage.removeItem("ageVerified");
              auth.signOut();
              window.location.href = '/';
            }, timeLeft);
          }
        }
      }
    };

    if (ageVerified) {
      checkRestriction();
    }

    return () => {
      if (sessionTimeout) {
        clearTimeout(sessionTimeout);
      }
    };
  }, [ageVerified]);

  const handleAgeVerified = () => {
    setAgeVerified(true);
  };

  const handleCategoriesSelected = () => {
    setCategoriesSelected(true);
  };

  if (!ageVerified) {
    return <AgeGate onAgeVerified={handleAgeVerified} />;
  }

  if (!categoriesSelected) {
    return <CategoryPicker onCategoriesSelected={handleCategoriesSelected} />;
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

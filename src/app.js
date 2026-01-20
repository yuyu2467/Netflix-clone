import React, { useContext, useState } from "react";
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
  const [ageVerified, setAgeVerified] = useState(localStorage.getItem("ageVerified") === "true");
  const [categoriesSelected, setCategoriesSelected] = useState(localStorage.getItem("selectedCategories") !== null);

  const handleAgeVerified = (minor) => {
    setAgeVerified(true);
    localStorage.setItem("ageVerified", "true");
    if (minor) {
      const startTime = new Date().getTime();
      localStorage.setItem("ageRestriction", JSON.stringify({ isMinor: true, startTime }));
    }
  };

  const handleCategoriesSelected = (categories) => {
    localStorage.setItem("selectedCategories", JSON.stringify(categories));
    setCategoriesSelected(true);
  };

  React.useEffect(() => {
    let sessionTimer = null;

    const endSession = () => {
      alert("Your session has ended due to age restriction.");
      localStorage.removeItem("ageRestriction");
      localStorage.removeItem("ageVerified");
      localStorage.removeItem("selectedCategories");
      auth.signOut();
      window.location.href = "/";
    };

    const restrictionData = localStorage.getItem("ageRestriction");
    if (restrictionData) {
      const { startTime } = JSON.parse(restrictionData);
      const currentTime = new Date().getTime();
      const timeElapsed = currentTime - startTime;
      const thirtyMinutes = 30 * 60 * 1000;

      if (timeElapsed >= thirtyMinutes) {
        endSession();
      } else {
        const timeLeft = thirtyMinutes - timeElapsed;
        sessionTimer = setTimeout(endSession, timeLeft);
      }
    }

    return () => {
      if (sessionTimer) {
        clearTimeout(sessionTimer);
      }
    };
  }, []);

  return (
    <div>
      {!ageVerified && <AgeGate onAgeVerified={handleAgeVerified} />}
      {ageVerified && !categoriesSelected && <CategoryPicker onCategoriesSelected={handleCategoriesSelected} />}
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

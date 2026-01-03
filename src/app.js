import React, { useState, useContext, useEffect } from "react";
import { Route, Switch, Redirect } from "react-router-dom";
import "./App.css";
import MoviesPage from "./pages/moviespage/MoviesPage";
import HomePage from "./pages/homepage/HomePage";
import CategoryPage from "./pages/categorypage/CategoryPage";
import SignInPage from "./pages/signinpage/SignInPage";
import { UserContext } from "./contexts/UserContext";
import auth from "./firebase/firebaseConfig";
import AgeVerification from "./components/ageVerification/AgeVerification";
import CategorySelection from "./components/categorySelection/CategorySelection";

function App() {
  let user = useContext(UserContext);

  const [onboardingStep, setOnboardingStep] = useState(() => {
    const ageVerified = localStorage.getItem("ageRestriction");
    const categoriesSelected = localStorage.getItem("selectedCategories");
    if (!ageVerified) return "ageVerification";
    if (!categoriesSelected) return "categorySelection";
    return "completed";
  });

  useEffect(() => {
    const checkRestriction = () => {
      const restrictionDataString = localStorage.getItem("ageRestriction");
      if (restrictionDataString) {
        const restrictionData = JSON.parse(restrictionDataString);
        if (restrictionData.isMinor && restrictionData.startTime) {
          const { startTime } = restrictionData;
          const currentTime = new Date().getTime();
          const timeElapsed = currentTime - startTime;
          const thirtyMinutes = 30 * 60 * 1000;

          if (timeElapsed >= thirtyMinutes) {
            alert("Your session has ended due to age restriction.");
            localStorage.removeItem("ageRestriction");
            localStorage.removeItem("selectedCategories");
            auth.signOut();
            window.location.href = '/';
          } else {
            const timeLeft = thirtyMinutes - timeElapsed;
            const timer = setTimeout(() => {
              alert("Your session has ended due to age restriction.");
              localStorage.removeItem("ageRestriction");
              localStorage.removeItem("selectedCategories");
              auth.signOut();
              window.location.href = '/';
            }, timeLeft);
            return () => clearTimeout(timer);
          }
        }
      }
    };

    const cleanup = checkRestriction();
    return cleanup;
  }, []);

  const handleAgeVerified = () => {
    setOnboardingStep("categorySelection");
  };

  const handleCategoriesSelected = () => {
    setOnboardingStep("completed");
  };

  if (onboardingStep === "ageVerification") {
    return <AgeVerification onAgeVerified={handleAgeVerified} />;
  }

  if (onboardingStep === "categorySelection") {
    return <CategorySelection onCategoriesSelected={handleCategoriesSelected} />;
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

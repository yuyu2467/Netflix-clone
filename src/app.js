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
import CategorySelection from "./components/categorySelection/CategorySelection";

function App() {
  let user = useContext(UserContext);
  const [onboardingStep, setOnboardingStep] = useState("loading"); // loading, age, category, done

  useEffect(() => {
    const ageVerified = localStorage.getItem("ageRestriction");
    const categoriesSelected = localStorage.getItem("selectedCategories");

    if (!ageVerified) {
      setOnboardingStep("age");
    } else if (!categoriesSelected) {
      setOnboardingStep("category");
    } else {
      setOnboardingStep("done");
    }
  }, []);

  useEffect(() => {
    if (onboardingStep !== "done") {
      return;
    }

    let sessionTimeout;
    const restrictionDataJSON = localStorage.getItem("ageRestriction");
    if (restrictionDataJSON) {
      const restrictionData = JSON.parse(restrictionDataJSON);
      if (restrictionData.isMinor) {
        const { startTime } = restrictionData;
        const currentTime = new Date().getTime();
        const timeElapsed = currentTime - startTime;
        const thirtyMinutes = 30 * 60 * 1000;
        const timeLeft = thirtyMinutes - timeElapsed;

        if (timeLeft > 0) {
          sessionTimeout = setTimeout(() => {
            alert("Your session has ended due to age restriction.");
            localStorage.removeItem("ageRestriction");
            localStorage.removeItem("selectedCategories");
            auth.signOut().then(() => {
              window.location.href = "/"; // Redirect to home
            });
          }, timeLeft);
        } else {
          // If time is already up, log out immediately.
          alert("Your session has ended due to age restriction.");
          localStorage.removeItem("ageRestriction");
          localStorage.removeItem("selectedCategories");
          auth.signOut().then(() => {
            window.location.href = "/"; // Redirect to home
          });
        }
      }
    }

    return () => {
      if (sessionTimeout) {
        clearTimeout(sessionTimeout);
      }
    };
  }, [onboardingStep]);

  if (onboardingStep === "loading") {
    return <div>Loading...</div>; // Or a spinner component
  }

  if (onboardingStep === "age") {
    return <AgeVerification onAgeVerified={() => setOnboardingStep("category")} />;
  }

  if (onboardingStep === "category") {
    return <CategorySelection onCategoriesSelected={() => setOnboardingStep("done")} />;
  }


  return (
    <div>
      <Switch>
        {!user ? (
          <>
            <Route path="/" exact component={HomePage} />
            <Route
              path="/signIn"
              exact
              render={(routeProps) => (
                <SignInPage {...routeProps} method="signIn" />
              )}
            />
            <Route
              path="/signUp"
              exact
              render={(routeProps) => (
                <SignInPage {...routeProps} method="signUp" />
              )}
            />
            <Redirect to="/" />
          </>
        ) : (
          <>
            <Route path="/movies" exact component={MoviesPage} />
            <Route
              path="/category/action"
              exact
              render={(routeProps) => (
                <CategoryPage
                  {...routeProps}
                  type="fetchActionMovies"
                  genre="Action Movies"
                />
              )}
            />
            <Route
              path="/category/horror"
              exact
              render={(routeProps) => (
                <CategoryPage
                  {...routeProps}
                  type="fetchHorrorMovies"
                  genre="Horror Movies"
                />
              )}
            />
            <Route
              path="/category/comedy"
              exact
              render={(routeProps) => (
                <CategoryPage
                  {...routeProps}
                  type="fetchComedyMovies"
                  genre="ComedyMovies"
                />
              )}
            />
            <Route
              path="/category/top_rated"
              exact
              render={(routeProps) => (
                <CategoryPage
                  {...routeProps}
                  type="fetchTopRated"
                  genre="Top Rated"
                />
              )}
            />
            <Route
              path="/category/netflix_originals"
              exact
              render={(routeProps) => (
                <CategoryPage
                  {...routeProps}
                  type="fetchNetflixOriginals"
                  genre="Netflix Originals"
                />
              )}
            />
            <Route
              path="/category/romance"
              exact
              render={(routeProps) => (
                <CategoryPage
                  {...routeProps}
                  type="fetchRomanceMovies"
                  genre="Romance Movies"
                />
              )}
            />
            <Route
              path="/category/trending"
              exact
              render={(routeProps) => (
                <CategoryPage
                  {...routeProps}
                  type="fetchTrending"
                  genre="Trending"
                />
              )}
            />
            <Route
              path="/category/documentaries"

              exact
              render={(routeProps) => (
                <CategoryPage
                  {...routeProps}
                  type="fetchDocumentaries"
                  genre="Documentaries"
                />
              )}
            />
            <Redirect to="/movies" />
          </>
        )}
      </Switch>
    </div>
  );
}


export default App;

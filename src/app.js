import React, { useContext } from "react";
import { Route, Switch, Redirect } from "react-router-dom";
import "./App.css";
import MoviesPage from "./pages/moviespage/MoviesPage";
import HomePage from "./pages/homepage/HomePage";
import CategoryPage from "./pages/categorypage/CategoryPage";
import SignInPage from "./pages/signinpage/SignInPage";
import Onboarding from "./pages/onboarding/Onboarding";
import { UserContext } from "./contexts/UserContext";
import auth from "./firebase/firebaseConfig";

function App() {
  let user = useContext(UserContext);

  React.useEffect(() => {
    let sessionTimeout;

    const checkRestriction = () => {
      const restrictionData = localStorage.getItem("ageRestriction");
      if (restrictionData) {
        const { isMinor, startTime } = JSON.parse(restrictionData);
        if (!isMinor) return;

        const currentTime = new Date().getTime();
        const timeElapsed = currentTime - startTime;
        const thirtyMinutes = 30 * 60 * 1000;

        const endSession = () => {
          alert("Your session has ended due to age restriction.");
          localStorage.removeItem("ageRestriction");
          localStorage.removeItem("selectedCategories");
          auth.signOut().then(() => {
            window.location.href = '/';
          });
        };

        if (timeElapsed >= thirtyMinutes) {
          endSession();
        } else {
          const timeLeft = thirtyMinutes - timeElapsed;
          clearTimeout(sessionTimeout);
          sessionTimeout = setTimeout(endSession, timeLeft);
        }
      }
    };

    checkRestriction();
    const interval = setInterval(checkRestriction, 60000);

    return () => {
      clearInterval(interval);
      clearTimeout(sessionTimeout);
    };
  }, []);

  const onboardingComplete = localStorage.getItem('selectedCategories') !== null;

  return (
    <div>
      <Switch>
        {!user ? (
          <>
            <Route path="/onboarding" exact component={Onboarding} />
            {onboardingComplete ? (
              <>
                <Route path="/" exact component={HomePage} />
                <Route path="/signIn" exact render={(routeProps) => <SignInPage {...routeProps} method="signIn" />} />
                <Route path="/signUp" exact render={(routeProps) => <SignInPage {...routeProps} method="signUp" />} />
                <Redirect to="/" />
              </>
            ) : (
              <Redirect to="/onboarding" />
            )}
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
        }
      </Switch>
    </div>
  )
}


export default App;

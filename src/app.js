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
  const timeoutIdRef = React.useRef(null);

  React.useEffect(() => {
    const endSession = () => {
      alert("Your session has ended due to age restriction.");
      localStorage.removeItem("ageRestriction");
      localStorage.removeItem("ageVerified");
      localStorage.removeItem("selectedCategories");
      if (auth.currentUser) {
        auth.signOut();
      }
      window.location.href = '/';
    };

    const checkRestriction = () => {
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
          if (timeoutIdRef.current) {
            clearTimeout(timeoutIdRef.current);
          }
          timeoutIdRef.current = setTimeout(endSession, timeLeft);
        }
      }
    };

    checkRestriction();
    const interval = setInterval(checkRestriction, 60000);

    return () => {
      clearInterval(interval);
      if (timeoutIdRef.current) {
        clearTimeout(timeoutIdRef.current);
      }
    };
  }, []);

  const onboardingComplete = localStorage.getItem('ageVerified') && localStorage.getItem('selectedCategories');

  return (
    <div>
      <Switch>
        {!user ? (
          <>
            <Route path="/onboarding" component={Onboarding} />
            {onboardingComplete ? (
              <Switch>
                <Route path="/" exact component={HomePage} />
                <Route path="/signIn" exact render={(routeProps) => <SignInPage {...routeProps} method="signIn" />} />
                <Route path="/signUp" exact render={(routeProps) => <SignInPage {...routeProps} method="signUp" />} />
                <Redirect from="*" to="/" />
              </Switch>
            ) : (
              <Redirect from="*" to="/onboarding" />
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
        )}
      </Switch>
    </div>
  );
}


export default App;

import React, { useContext, useState, useEffect } from "react";
import { Route, Switch, Redirect } from "react-router-dom";
import "./App.css";
import MoviesPage from "./pages/moviespage/MoviesPage";
import HomePage from "./pages/homepage/HomePage";
import CategoryPage from "./pages/categorypage/CategoryPage";
import SignInPage from "./pages/signinpage/SignInPage";
import { UserContext } from "./contexts/UserContext";
import auth from "./firebase/firebaseConfig";
import SessionTimeoutNotification from "./components/notification/Notification";

function App() {
  let user = useContext(UserContext);
  const [showTimeoutNotification, setShowTimeoutNotification] = useState(false);

  useEffect(() => {
    const restrictionData = localStorage.getItem("ageRestriction");
    let timeoutId;

    if (restrictionData) {
      const { startTime } = JSON.parse(restrictionData);
      const currentTime = new Date().getTime();
      const thirtyMinutes = 30 * 60 * 1000;
      const timeElapsed = currentTime - startTime;
      const timeLeft = thirtyMinutes - timeElapsed;

      if (timeLeft <= 0) {
        setShowTimeoutNotification(true);
      } else {
        timeoutId = setTimeout(() => {
          setShowTimeoutNotification(true);
        }, timeLeft);
      }
    }
    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  const handleContinue = () => {
    setShowTimeoutNotification(false);
    localStorage.removeItem("ageRestriction");
    auth.signOut();
    window.location.href = '/';
  };

  return (
    <div>
      {showTimeoutNotification && <SessionTimeoutNotification onContinue={handleContinue} />}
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

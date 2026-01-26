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
import CategoryPicker from "./components/categoryPicker/CategoryPicker";
import Disclaimer from "./components/disclaimer/Disclaimer";
import SessionTimeoutModal from "./components/sessionTimeoutModal/SessionTimeoutModal";

function App() {
  const user = useContext(UserContext);
  const [ageVerified, setAgeVerified] = useState(localStorage.getItem('ageVerified') === 'true');
  const [categoriesSelected, setCategoriesSelected] = useState(!!localStorage.getItem('selectedCategories'));
  const [isMinor, setIsMinor] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [showTimeoutModal, setShowTimeoutModal] = useState(false);

  useEffect(() => {
    const restrictionData = localStorage.getItem("ageRestriction");
    if (restrictionData) {
      setIsMinor(JSON.parse(restrictionData).isMinor);
    }
  }, []);

  useEffect(() => {
    const handleSessionEnd = () => {
      setShowTimeoutModal(true);
      localStorage.removeItem("ageRestriction");
      localStorage.removeItem("ageVerified");
      localStorage.removeItem("selectedCategories");
      auth.signOut();
    };

    if (ageVerified && isMinor) {
      const restrictionData = localStorage.getItem("ageRestriction");
      if (restrictionData) {
        const { startTime } = JSON.parse(restrictionData);
        const currentTime = new Date().getTime();
        const timeElapsed = currentTime - startTime;
        const thirtyMinutes = 30 * 60 * 1000;
        const timeLeft = thirtyMinutes - timeElapsed;

        if (timeLeft <= 0) {
          handleSessionEnd();
        } else {
          const timer = setTimeout(handleSessionEnd, timeLeft);
          return () => clearTimeout(timer);
        }
      }
    }
  }, [ageVerified, isMinor]);

  const handleAgeVerified = (isVerified, isMinor) => {
    setAgeVerified(isVerified);
    if (isMinor) {
      setIsMinor(true);
      setShowDisclaimer(true);
    }
  };

  const handleDisclaimerAccepted = () => {
    setShowDisclaimer(false);
  };

  const handleCategoriesSelected = () => {
    setCategoriesSelected(true);
  };

  const handleCloseModal = () => {
    setShowTimeoutModal(false);
    window.location.reload();
  };

  if (!ageVerified) {
    return <AgeVerification onAgeVerified={handleAgeVerified} />;
  }

  if (showDisclaimer) {
    return <Disclaimer onDisclaimerAccepted={handleDisclaimerAccepted} />;
  }

  if (!categoriesSelected) {
    return <CategoryPicker onCategoriesSelected={handleCategoriesSelected} />;
  }

  return (
    <div>
      <SessionTimeoutModal show={showTimeoutModal} onClose={handleCloseModal} />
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

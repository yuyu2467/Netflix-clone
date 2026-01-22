import React, { useContext, useState, useEffect } from "react";
import { Route, Switch, Redirect } from "react-router-dom";
import "./App.css";
import MoviesPage from "./pages/moviespage/MoviesPage";
import HomePage from "./pages/homepage/HomePage";
import CategoryPage from "./pages/categorypage/CategoryPage";
import SignInPage from "./pages/signinpage/SignInPage";
import { UserContext } from "./contexts/UserContext";
import auth from "./firebase/firebaseConfig";
import AgeVerification from "./components/ageverification/AgeVerification";
import CategoryPicker from "./components/categorypicker/CategoryPicker";

function App() {
  let user = useContext(UserContext);
  const [showAgeVerification, setShowAgeVerification] = useState(!localStorage.getItem('ageVerified'));
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);

  useEffect(() => {
    const ageVerified = localStorage.getItem('ageVerified');
    const categoriesSelected = localStorage.getItem('selectedCategories');

    if (!ageVerified) {
      setShowAgeVerification(true);
    } else if (!categoriesSelected) {
      setShowCategoryPicker(true);
    }
  }, []);


  React.useEffect(() => {
    const checkRestriction = () => {
      const restrictionData = localStorage.getItem("ageRestriction");
      if (restrictionData) {
        const { startTime } = JSON.parse(restrictionData);
        const currentTime = new Date().getTime();
        const timeElapsed = currentTime - startTime;
        const thirtyMinutes = 30 * 60 * 1000;

        const sessionEnd = () => {
          auth.signOut().then(() => {
            localStorage.removeItem('ageRestriction');
            localStorage.removeItem('ageVerified');
            localStorage.removeItem('selectedCategories');
            window.location.href = '/';
          });
        };

        if (timeElapsed >= thirtyMinutes) {
          sessionEnd();
        } else {
          const timeLeft = thirtyMinutes - timeElapsed;
          const timer = setTimeout(sessionEnd, timeLeft);
          return () => clearTimeout(timer);
        }
      }
    };

    checkRestriction();
    // Re-check periodically in case of tab focus changes or local storage updates
    const interval = setInterval(checkRestriction, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleAgeVerified = () => {
    setShowAgeVerification(false);
    if (!localStorage.getItem('selectedCategories')) {
      setShowCategoryPicker(true);
    }
  };

  const handleCategoriesSelected = () => {
    setShowCategoryPicker(false);
  };

  if (showAgeVerification) {
    return <AgeVerification onAgeVerified={handleAgeVerified} />;
  }

  if (showCategoryPicker) {
    return <CategoryPicker onCategoriesSelected={handleCategoriesSelected} />;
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

import { Outlet } from "react-router-dom";
import JokeMenu from "./Jokes/JokeMenu.jsx";
import "./Home.css"
function Home() {
  return (
    <div className="home-container">
      <div className="home-intro">
        <h1 className="home-title">Meet Roi Shalom!!!!!!!</h1>
        <p className="home-description">
          Roi is a generational talent in the art of everything
        </p>
        <p className="home-description">
          Roi works at the generational start-up "Yields App"
        </p>
      </div>

      <div className="home-jokemenu">
        <JokeMenu />
      </div>

      {/* This is where Joke1 / Joke2 / Joke3 will render */}
      <div className="home-joke-content">
        <Outlet />
      </div>
    </div>
  );
}

export default Home;

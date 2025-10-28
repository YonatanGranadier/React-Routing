import { Link } from "react-router-dom";

function JokeMenu() {
  return (
    <nav>
      <ul>
        <li><Link to="Joke1">Joke 1</Link></li>
        <li><Link to="Joke2">Joke 2</Link></li>
        <li><Link to="Joke3">Joke 3</Link></li>
      </ul>
    </nav>
  );
}

export default JokeMenu;

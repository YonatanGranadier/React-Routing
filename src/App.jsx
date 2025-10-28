import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import About from "./Components/About";
import Apply from "./Components/Apply";
import Menu from "./Components/Menu";
import Joke1 from "./Components/Jokes/Joke1.jsx";
import Joke2 from "./Components/Jokes/Jokea.jsx";
import Joke3 from "./Components/Jokes/Jokeb.jsx";

function App() {
  return (
    <BrowserRouter>
      <Menu />
      <Routes>
        {/* Home is now a parent route */}
        <Route path="/" element={<Home />}>
          <Route path="Joke1" element={<Joke1 />} />
          <Route path="Joke2" element={<Joke2 />} />
          <Route path="Joke3" element={<Joke3 />} />
        </Route>

        <Route path="/about" element={<About />} />
        <Route path="/apply" element={<Apply />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { useState } from "react";
import Admin from "./components/Admin";
import Landing from "./components/Landing";
import "./App.css";

function App() {

  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <div>

      {/* NAVBAR */}
      <nav className="navbar">

        {/* LOGO */}
        <h2 className="logo">
          RealTrust
        </h2>


        {/* NAV ITEMS */}
        <ul className="navLinks">

          <li
            className={!isAdmin ? "active" : ""}
            onClick={() => setIsAdmin(false)}
          >
            Home
          </li>

          <li
            className={isAdmin ? "active" : ""}
            onClick={() => setIsAdmin(true)}
          >
            Admin
          </li>

        </ul>

      </nav>


      {/* PAGE SWITCH */}
      {isAdmin ? <Admin /> : <Landing />}

    </div>
  );
}

export default App;


import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Mon Blog</h2>

      <div className="nav-links">
        <NavLink to="/" end>
          Accueil
        </NavLink>

        <NavLink to="/articles">
          Articles
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;

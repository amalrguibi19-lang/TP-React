import { NavLink, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Navbar() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const titles = {
      "/": "Tableau de bord",
      "/livres": "Catalogue des livres",
      "/livres/nouveau": "Ajouter un livre"
    };
    document.title = `${titles[location.pathname] || "BiblioApp"} | BiblioApp`;
  }, [location.pathname]);

  return (
    <header className="topbar">
      <div className="nav-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark">B</span>
          <span>Biblio<span className="brand-light">App</span></span>
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/" end>Tableau de bord</NavLink>
          <NavLink to="/livres">Catalogue</NavLink>
          <NavLink to="/livres/nouveau" className="nav-add">+ Ajouter un livre</NavLink>
        </nav>
        <button className="theme-btn" onClick={toggleTheme} aria-label="Changer le thème">
          {theme === "light" ? "☾" : "☀"} <span>{theme === "light" ? "Sombre" : "Clair"}</span>
        </button>
      </div>
    </header>
  );
}
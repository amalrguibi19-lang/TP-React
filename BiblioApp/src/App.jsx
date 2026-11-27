import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Livres from "./pages/Livres.jsx";
import NouveauLivre from "./pages/NouveauLivre.jsx";
import DetailLivre from "./pages/DetailLivre.jsx";
import PreterLivre from "./pages/PreterLivre.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/livres" element={<Livres />} />
          <Route path="/livres/nouveau" element={<NouveauLivre />} />
          <Route path="/livres/:id/preter" element={<PreterLivre />} />
          <Route path="/livres/:id" element={<DetailLivre />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">BiblioApp · Gestion de bibliothèque · {new Date().getFullYear()}</footer>
    </div>
  );
}
import { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext.jsx";
import BookCard from "../components/BookCard.jsx";

export default function Livres() {
  const { livres, handleSupprimer } = useLibrary();
  const [recherche, setRecherche] = useState("");
  const [genre, setGenre] = useState("Tous");
  const [disponibilite, setDisponibilite] = useState("Tous");
  const searchRef = useRef(null);
  const navigate = useNavigate();

  const livresFiltres = useMemo(() => livres.filter((livre) => {
    const texte = `${livre.titre} ${livre.auteur}`.toLowerCase();
    const matchRecherche = texte.includes(recherche.toLowerCase());
    const matchGenre = genre === "Tous" || livre.genre === genre;
    const matchDisponibilite = disponibilite === "Tous" ||
      (disponibilite === "Disponible" ? livre.disponible : !livre.disponible);
    return matchRecherche && matchGenre && matchDisponibilite;
  }), [livres, recherche, genre, disponibilite]);

  const supprimer = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce livre ?")) handleSupprimer(id);
  };

  return (
    <>
      <section className="page-heading">
        <div><p className="eyebrow">COLLECTION</p><h1>Catalogue des livres</h1>
          <p className="page-subtitle">Recherchez, filtrez et gérez les livres de la bibliothèque.</p></div>
        <Link className="btn btn-primary" to="/livres/nouveau">＋ Nouveau livre</Link>
      </section>

      <section className="filter-panel">
        <div className="search-wrap"><span>⌕</span>
          <input ref={searchRef} value={recherche} onChange={(e) => setRecherche(e.target.value)}
            placeholder="Rechercher par titre ou auteur..." />
          <button className="search-focus" onClick={() => searchRef.current?.focus()}>Focus</button>
        </div>
        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option>Tous</option><option>Roman</option><option>Littérature</option>
          <option>Informatique</option><option>Histoire</option><option>Science</option>
        </select>
        <select value={disponibilite} onChange={(e) => setDisponibilite(e.target.value)}>
          <option>Tous</option><option>Disponible</option><option>Emprunté</option>
        </select>
      </section>

      <p className="results-count">{livresFiltres.length} livre(s) trouvé(s)</p>
      {livresFiltres.length ? (
        <div className="book-grid">
          {livresFiltres.map((livre) => <BookCard key={livre.id} livre={livre}
            onPreter={(id) => navigate(`/livres/${id}/preter`)}
            onSupprimer={supprimer} />)}
        </div>
      ) : <div className="empty-state"><span>⌕</span><h3>Aucun livre trouvé</h3><p>Essayez de modifier vos critères de recherche.</p></div>}
    </>
  );
}
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext.jsx";
import StatCard from "../components/StatCard.jsx";
import BookCard from "../components/BookCard.jsx";

export default function Dashboard() {
  const { livres, handleSupprimer } = useLibrary();
  const stats = useMemo(() => {
    const pretes = livres.filter((livre) => !livre.disponible);
    const retards = pretes.reduce((total, livre) =>
      total + livre.prets.filter((pret) => !pret.rendu && pret.dateRetourPrevue < new Date().toISOString().slice(0, 10)).length, 0);
    const genres = livres.reduce((acc, livre) => {
      acc[livre.genre] = (acc[livre.genre] || 0) + livre.prets.length;
      return acc;
    }, {});
    const genreTop = Object.entries(genres).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
    return { pretes: pretes.length, retards, genreTop };
  }, [livres]);

  const recent = livres.slice(0, 3);

  return (
    <>
      <section className="page-heading">
        <div><p className="eyebrow">VOTRE ESPACE DE LECTURE</p><h1>Tableau de bord</h1>
          <p className="page-subtitle">Suivez l'activité et gérez votre bibliothèque en un seul endroit.</p></div>
        <Link className="btn btn-primary" to="/livres/nouveau">＋ Ajouter un livre</Link>
      </section>

      <section className="stats-grid">
        <StatCard label="Total des livres" value={livres.length} icon="▤" detail="Dans le catalogue" />
        <StatCard label="Livres prêtés" value={stats.pretes} icon="↗" detail="En circulation" />
        <StatCard label="Prêts en retard" value={stats.retards} icon="◷" detail="À vérifier" />
        <StatCard label="Genre le plus emprunté" value={stats.genreTop} icon="✦" detail="Selon l'historique" />
      </section>

      <section className="section-heading"><div><h2>Livres du catalogue</h2><p className="muted">Un aperçu de votre collection.</p></div>
        <Link className="text-link" to="/livres">Voir tout →</Link></section>
      <div className="book-grid">
        {recent.map((livre) => <BookCard key={livre.id} livre={livre} onPreter={() => {}} onSupprimer={(id) => {
          if (window.confirm("Supprimer ce livre ?")) handleSupprimer(id);
        }} />)}
      </div>
    </>
  );
}
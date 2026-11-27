import { useMemo } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext.jsx";
import GenreBadge from "../components/GenreBadge.jsx";

export default function DetailLivre() {
  const { id } = useParams();
  const { livres, dispatch, handleSupprimer } = useLibrary();
  const navigate = useNavigate();
  const location = useLocation();
  const livre = livres.find((item) => item.id === id);
  const historique = useMemo(() => livre ? [...livre.prets].reverse() : [], [livre]);

  if (!livre) return <div className="empty-state"><h2>Livre introuvable</h2><Link className="btn btn-primary" to="/livres">Retour au catalogue</Link></div>;

  const pretActif = livre.prets.find((pret) => !pret.rendu);
  const rendre = () => {
    if (window.confirm("Confirmer le retour de ce livre ?")) {
      dispatch({ type: "RENDRE", payload: id });
      navigate(`/livres/${id}`, { replace: true, state: { flash: "Le livre a été rendu avec succès." } });
    }
  };
  const supprimer = () => {
    if (window.confirm("Supprimer définitivement ce livre ?")) {
      handleSupprimer(id);
      navigate("/livres", { state: { flash: `Le livre « ${livre.titre} » a été supprimé.` } });
    }
  };

  return (
    <section>
      <button className="back-link" onClick={() => navigate(-1)}>← Retour</button>
      {location.state?.flash && <div className="flash-message">✓ {location.state.flash}</div>}
      <div className="detail-layout panel">
        <div className="detail-cover"><span>▤</span><small>{livre.genre}</small></div>
        <div className="detail-content">
          <p className="eyebrow">FICHE DU LIVRE</p><h1>{livre.titre}</h1>
          <p className="page-subtitle">par {livre.auteur}</p>
          <div className="detail-tags"><GenreBadge genre={livre.genre} /><span className={`status ${livre.disponible ? "available" : "borrowed"}`}>{livre.disponible ? "Disponible" : "Emprunté"}</span></div>
          <div className="detail-meta"><div><small>Année</small><strong>{livre.annee}</strong></div><div><small>Nombre de prêts</small><strong>{livre.prets.length}</strong></div></div>
          <div className="detail-actions">
            {livre.disponible
              ? <Link className="btn btn-primary" to={`/livres/${id}/preter`}>Prêter ce livre</Link>
              : <button className="btn btn-primary" onClick={rendre}>✓ Marquer comme rendu</button>}
            <button className="btn btn-outline danger-outline" onClick={supprimer}>Supprimer</button>
          </div>
        </div>
      </div>
      <section className="section-heading"><div><h2>Historique des prêts</h2><p className="muted">Les emprunts et retours de ce livre.</p></div></section>
      {historique.length ? <div className="panel history-list">{historique.map((pret, index) => (
        <div className="history-row" key={`${pret.eleve}-${index}`}><div><strong>{pret.eleve}</strong><p className="muted">Sortie : {pret.dateSortie} · Retour prévu : {pret.dateRetourPrevue}</p></div>
          <span className={`status ${pret.rendu ? "available" : "borrowed"}`}>{pret.rendu ? "Rendu" : "En cours"}</span></div>
      ))}</div> : <div className="empty-state small-empty">Aucun prêt enregistré pour le moment.</div>}
      {pretActif && <p className="muted detail-note">Emprunt actuellement en cours par {pretActif.eleve}.</p>}
    </section>
  );
}
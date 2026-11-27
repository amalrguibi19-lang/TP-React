
import { memo } from "react";
import { Link } from "react-router-dom";
import GenreBadge from "./GenreBadge.jsx";

function BookCard({ livre, onPreter, onSupprimer }) {
  const actif = livre.prets.find((pret) => !pret.rendu);

  return (
    <article className="book-card">
      <div className="book-cover">
        {livre.image ? (
          <img
            src={livre.image}
            alt={`Couverture de ${livre.titre}`}
            className="book-cover-image"
          />
        ) : (
          <span>▤</span>
        )}
        <small>{livre.genre}</small>
      </div>

      <div className="book-info">
        <div className="book-title-row">
          <h3>{livre.titre}</h3>
          <span
            className={`status ${
              livre.disponible ? "available" : "borrowed"
            }`}
          >
            {livre.disponible ? "Disponible" : "Emprunté"}
          </span>
        </div>

        <p className="muted">
          {livre.auteur} · {livre.annee}
        </p>

        <GenreBadge genre={livre.genre} />

        {!livre.disponible && actif && (
          <p className="borrower">Emprunté par {actif.eleve}</p>
        )}

        <div className="card-actions">
          <Link
            className="btn btn-small btn-outline"
            to={`/livres/${livre.id}`}
          >
            Détails
          </Link>

          {livre.disponible && (
            <button
              className="btn btn-small btn-primary"
              onClick={() => onPreter(livre.id)}
            >
              Prêter
            </button>
          )}

          <button
            className="icon-button danger-text"
            title="Supprimer"
            onClick={() => onSupprimer(livre.id)}
          >
            ✕
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(BookCard);

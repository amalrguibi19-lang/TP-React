
import { useState } from "react";

export default function FormulaireClassique() {
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [erreurs, setErreurs] = useState({});
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const nouvellesErreurs = {};

    if (nom.trim().length < 3) {
      nouvellesErreurs.nom = "Le nom doit contenir au moins 3 caractères.";
    }

    if (!/^(06|07)[0-9]{8}$/.test(telephone)) {
      nouvellesErreurs.telephone =
        "Le téléphone doit contenir 10 chiffres et commencer par 06 ou 07.";
    }

    setErreurs(nouvellesErreurs);

    if (Object.keys(nouvellesErreurs).length === 0) {
      setMessage("Réservation envoyée avec succès !");
      setNom("");
      setTelephone("");
    }
  }

  return (
    <div>
      <h2>Version classique</h2>

      <form onSubmit={handleSubmit}>
        <label>Nom complet :</label>
        <input
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />
        {erreurs.nom && <p className="erreur">{erreurs.nom}</p>}

        <label>Téléphone :</label>
        <input
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
        />
        {erreurs.telephone && (
          <p className="erreur">{erreurs.telephone}</p>
        )}

        <button type="submit">Envoyer</button>
      </form>

      {message && <p className="succes">{message}</p>}
    </div>
  );
}

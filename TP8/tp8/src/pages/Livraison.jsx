import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Livraison() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const produit = state?.produit;

  const [adresse, setAdresse] = useState("");

  // ⚠️ Si accès direct sans produit → retour boutique
  useEffect(() => {
    if (!produit) navigate("/boutique", { replace: true });
  }, [produit, navigate]);

  if (!produit) return null;

  const continuer = () => {
    navigate("/commande/paiement", { state: { produit, adresse } });
  };

  return (
    <div>
      <h2>Livraison</h2>
      <p>Produit : {produit.nom}</p>

      <input
        placeholder="Adresse"
        value={adresse}
        onChange={(e) => setAdresse(e.target.value)}
      />

      <div className="actions">
        <button onClick={() => navigate(-1)}>← Retour</button>
        <button onClick={continuer} disabled={!adresse}>
          Continuer →
        </button>
      </div>
    </div>
  );
}
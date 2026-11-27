import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Paiement() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [mode, setMode] = useState("Carte");

  // ⚠️ Garde
  useEffect(() => {
    if (!state?.produit) navigate("/boutique", { replace: true });
  }, [state, navigate]);

  if (!state?.produit) return null;

  const payer = () => {
    navigate("/commande/confirmation", {
      state: { ...state, modePaiement: mode },
      replace: true,   // ← « Précédent » ولّى ما يرجعش هنا
    });
  };

  return (
    <div>
      <h2>Paiement</h2>
      <p>Total : {state.produit.prix} DH</p>

      <label>
        <input type="radio" checked={mode === "Carte"} onChange={() => setMode("Carte")} />
        Carte
      </label>
      <label>
        <input type="radio" checked={mode === "Espèces"} onChange={() => setMode("Espèces")} />
        Espèces
      </label>

      <div className="actions">
        <button onClick={() => navigate(-1)}>← Retour</button>
        <button onClick={payer}>Payer</button>
      </div>
    </div>
  );
}
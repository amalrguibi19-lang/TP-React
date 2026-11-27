import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Confirmation() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [secondes, setSecondes] = useState(5);

  // 🔁 Redirection auto après 5 s (avec nettoyage)
  useEffect(() => {
    if (!state?.produit) {
      navigate("/boutique", { replace: true });
      return;
    }
    const t = setTimeout(
      () => navigate("/boutique", { replace: true }),
      5000
    );
    const i = setInterval(() => setSecondes((s) => s - 1), 1000);
    return () => { clearTimeout(t); clearInterval(i); };
  }, [state, navigate]);

  if (!state?.produit) return null;

  return (
    <div>
      <h2>✅ Commande confirmée</h2>
      <p>Produit : {state.produit.nom}</p>
      <p>Adresse : {state.adresse}</p>
      <p>Paiement : {state.modePaiement}</p>
      <p>Retour dans {secondes} s…</p>
    </div>
  );
}
import { useNavigate } from "react-router-dom";

const produits = [
  { id: 1, nom: "Casque", prix: 499 },
  { id: 2, nom: "Clavier", prix: 750 },
  { id: 3, nom: "Souris", prix: 320 },
];

export default function Boutique() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Boutique</h2>
      {produits.map((p) => (
        <div key={p.id} className="carte">
          <span>{p.nom} — {p.prix} DH</span>
          <button
            onClick={() =>
              navigate("/commande/livraison", { state: { produit: p } })
            }
          >
            Commander
          </button>
        </div>
      ))}
    </div>
  );
}
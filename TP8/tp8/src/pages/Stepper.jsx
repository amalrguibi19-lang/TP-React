import { useLocation } from "react-router-dom";

const etapes = [
  { n: 1, nom: "Livraison", path: "/commande/livraison" },
  { n: 2, nom: "Paiement", path: "/commande/paiement" },
  { n: 3, nom: "Confirmation", path: "/commande/confirmation" },
];

export default function Stepper() {
  const { pathname } = useLocation();
  if (!pathname.startsWith("/commande")) return null;

  return (
    <div className="stepper">
      {etapes.map((e) => (
        <span
          key={e.n}
          className={pathname === e.path ? "active" : ""}
        >
          {e.n}. {e.nom}
        </span>
      ))}
    </div>
  );
}
import { Routes, Route } from "react-router-dom";
import Boutique from "./pages/Boutique.jsx";
import Livraison from "./pages/Livraison.jsx";
import Paiement from "./pages/Paiement.jsx";
import Confirmation from "./pages/Confirmation.jsx";
import Stepper from "./pages/Stepper.jsx";

export default function App() {
  return (
    <div className="app">
      <Stepper />
      <Routes>
        <Route path="/boutique" element={<Boutique />} />
        <Route path="/commande/livraison" element={<Livraison />} />
        <Route path="/commande/paiement" element={<Paiement />} />
        <Route path="/commande/confirmation" element={<Confirmation />} />
      </Routes>
    </div>
  );
}
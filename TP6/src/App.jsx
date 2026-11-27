
import { useState, useMemo, useCallback } from "react";

import { produits } from "./data/produits";

import ProductRow from "./components/ProductRow";

function App() {

  const [categorie, setCategorie] = useState("Toutes");
  const [prixMax, setPrixMax] = useState(5000);
  const [enStock, setEnStock] = useState(false);
  const [compact, setCompact] = useState(false);
  const [favoris, setFavoris] = useState([]);

  // Filtrage avec useMemo
  const produitsFiltres = useMemo(() => {

    console.time("Filtrage");

    const resultat = produits.filter((p) => {

      const categorieOK =
        categorie === "Toutes" || p.categorie === categorie;

      const prixOK = p.prix <= prixMax;

      const stockOK = !enStock || p.stock > 0;

      return categorieOK && prixOK && stockOK;

    });

    console.timeEnd("Filtrage");

    return resultat;

  }, [categorie, prixMax, enStock]);

  // Prix moyen
  const prixMoyen = useMemo(() => {

    if (produitsFiltres.length === 0) return 0;

    const total = produitsFiltres.reduce(
      (somme, p) => somme + p.prix,
      0
    );

    return total / produitsFiltres.length;

  }, [produitsFiltres]);

  // Produit le plus cher
  const produitCher = useMemo(() => {

    if (produitsFiltres.length === 0) return null;

    return produitsFiltres.reduce(
      (max, p) => p.prix > max.prix ? p : max
    );

  }, [produitsFiltres]);

  // Valeur totale du stock
  const valeurStock = useMemo(() => {

    return produitsFiltres.reduce(
      (total, p) => total + p.prix * p.stock,
      0
    );

  }, [produitsFiltres]);

  // Gestion des favoris
  const onToggleFavori = useCallback((id) => {

    setFavoris((prev) => {

      return prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];

    });

  }, []);

  return (

    <div className="container">

      <h1>Catalogue de Produits</h1>

      <h2>Filtres</h2>

      <div className="filters">

        <label>Catégorie :</label>

        <select
          value={categorie}
          onChange={(e) => setCategorie(e.target.value)}
        >
          <option value="Toutes">Toutes</option>
          <option value="Informatique">Informatique</option>
          <option value="Téléphone">Téléphone</option>
          <option value="Accessoires">Accessoires</option>
          <option value="Vêtements">Vêtements</option>
          <option value="Maison">Maison</option>
        </select>

        <label>
          Prix maximum : {prixMax} DH
        </label>

        <input
          type="range"
          min="10"
          max="5000"
          step="10"
          value={prixMax}
          onChange={(e) => setPrixMax(Number(e.target.value))}
        />

        <label>
          <input
            type="checkbox"
            checked={enStock}
            onChange={(e) => setEnStock(e.target.checked)}
          />
          En stock uniquement
        </label>

      </div>

      <button onClick={() => setCompact(!compact)}>
        {compact ? "Mode normal" : "Mode compact"}
      </button>

      <h2>Statistiques</h2>

      <div className="stats">

        <p>Produits trouvés : {produitsFiltres.length}</p>

        <p>Prix moyen : {prixMoyen.toFixed(2)} DH</p>

        <p>
          Produit le plus cher :{" "}
          {produitCher
            ? `${produitCher.nom} - ${produitCher.prix} DH`
            : "Aucun produit"}
        </p>

        <p>
          Valeur totale du stock : {valeurStock.toLocaleString("fr-FR")} DH
        </p>

        <p>Favoris : {favoris.length}</p>

      </div>

      <h2>Liste des produits</h2>

      <div className="products">

        {produitsFiltres.map((p) => (

          <ProductRow
            key={p.id}
            produit={p}
            favori={favoris.includes(p.id)}
            onToggleFavori={onToggleFavori}
            compact={compact}
          />

        ))}

      </div>

    </div>
  );
}

export default App;


import React from "react";

const ProductRow = React.memo(function ProductRow({
  produit,
  favori,
  onToggleFavori,
  compact
}) {

  console.log("Render Product :", produit.id);

  return (
    <div className={compact ? "product compact" : "product"}>

      <div>
        <h3>{produit.nom}</h3>

        <p>Catégorie : {produit.categorie}</p>

        <p>Prix : {produit.prix} DH</p>

        <p>
          Stock : {produit.stock}
        </p>
      </div>

      <button
        onClick={() => onToggleFavori(produit.id)}
      >
        {favori ? "❤️ Favori" : "♡ Ajouter aux favoris"}
      </button>

    </div>
  );
});

export default ProductRow;

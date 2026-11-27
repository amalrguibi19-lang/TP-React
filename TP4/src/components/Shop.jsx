
import ProductCard from "./ProductCard";

function Shop() {

  const produits = [
    {
      id: 1,
      nom: "Caftan Rouge et Doré",
      prix: 2500,
      image: "Caftan Rouge et Doré.png"
    },
    {
      id: 2,
      nom: "Caftan Bleu Royal",
      prix: 2800,
      image: "Caftan Bleu Royal.png"
    },
    {
      id: 3,
      nom: "Caftan Vert Émeraude",
      prix: 3000,
      image: "Caftan Vert Émeraude.png"
    },
    {
      id: 4,
      nom: "Caftan Noir et Royal",
      prix: 3200,
      image: "Caftan Noir et Royal.png"
    }
  ];

  return (
    <div className="shop">

      <h2>Notre Collection de Caftans</h2>

      <div className="products">

        {produits.map((p) => (
          <ProductCard
            key={p.id}
            nom={p.nom}
            prix={p.prix}
            image={p.image}
          />
        ))}

      </div>

    </div>
  );
}

export default Shop;

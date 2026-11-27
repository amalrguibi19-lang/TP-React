
import { useAuth } from "../context/AuthContext";
import { useCurrency } from "../context/CurrencyContext";

function ProductCard({ nom, prix, image }) {

  const { user } = useAuth();
  const { formatPrix } = useCurrency();

  return (
    <div className="product-card">

      <img src={image} alt={nom} />

      <h3>{nom}</h3>

      <p>{formatPrix(prix)}</p>

      {user && (
        <button>
          Ajouter au panier
        </button>
      )}

    </div>
  );
}

export default ProductCard;

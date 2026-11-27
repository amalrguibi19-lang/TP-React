
import UserMenu from "./UserMenu";
import { useCurrency } from "../context/CurrencyContext";

function Navbar() {

  const { currency, setCurrency } = useCurrency();

  return (
    <nav>
      <h2>Caftan Marocain</h2>

      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
      >
        <option value="MAD">MAD</option>
        <option value="EUR">EUR</option>
        <option value="USD">USD</option>
      </select>

      <UserMenu />
    </nav>
  );
}

export default Navbar;

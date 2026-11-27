
import { createContext, useContext, useState } from "react";

const CurrencyContext = createContext();

export function CurrencyProvider({ children }) {

  const [currency, setCurrency] = useState("MAD");

  const rates = {
    MAD: 1,
    EUR: 0.092,
    USD: 0.10
  };

  function formatPrix(montantEnMAD) {
    const prix = montantEnMAD * rates[currency];

    return prix.toFixed(2) + " " + currency;
  }

  return (
    <CurrencyContext.Provider
      value={{ currency, setCurrency, formatPrix }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);

  if (!context) {
    throw new Error("useCurrency doit être utilisé dans CurrencyProvider");
  }

  return context;
}

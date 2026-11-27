import { createContext, useCallback, useContext, useEffect, useReducer } from "react";
import { libraryReducer } from "../reducer/libraryReducer.js";
import { seedBooks } from "../data/seedBooks.js";

const LibraryContext = createContext(null);
const STORAGE_KEY = "biblioapp_livres";

export function LibraryProvider({ children }) {
  const [livres, dispatch] = useReducer(libraryReducer, seedBooks);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) dispatch({ type: "CHARGER", payload: JSON.parse(saved) });
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(livres));
  }, [livres]);

  const handlePreter = useCallback((id, pret) => {
    dispatch({ type: "PRETER", payload: { id, pret } });
  }, []);

  const handleSupprimer = useCallback((id) => {
    dispatch({ type: "SUPPRIMER_LIVRE", payload: id });
  }, []);

  const value = { livres, dispatch, handlePreter, handleSupprimer };
  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (!context) throw new Error("useLibrary doit être utilisé dans LibraryProvider");
  return context;
}
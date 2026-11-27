export function libraryReducer(state, action) {
  switch (action.type) {
    case "CHARGER":
      return action.payload;
    case "AJOUTER_LIVRE":
      return [action.payload, ...state];
    case "SUPPRIMER_LIVRE":
      return state.filter((livre) => livre.id !== action.payload);
    case "PRETER":
      return state.map((livre) =>
        livre.id === action.payload.id
          ? { ...livre, disponible: false, prets: [...livre.prets, action.payload.pret] }
          : livre
      );
    case "RENDRE":
      return state.map((livre) => {
        if (livre.id !== action.payload) return livre;
        const prets = livre.prets.map((pret, index) =>
          index === livre.prets.length - 1 && !pret.rendu ? { ...pret, rendu: true } : pret
        );
        return { ...livre, disponible: true, prets };
      });
    default:
      return state;
  }
}
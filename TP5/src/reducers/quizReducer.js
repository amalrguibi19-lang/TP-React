
export const initialState = {
  statut: "accueil",
  index: 0,
  reponseChoisie: null,
  score: 0,
  historique: []
};

export function quizReducer(state, action) {

  switch (action.type) {

    case "DEMARRER":
      return {
        ...initialState,
        statut: "en_cours",
        questions: action.payload
      };

    case "REPONDRE": {

      if (state.reponseChoisie !== null) {
        return state;
      }

      const question = state.questions[state.index];
      const choix = action.choix;

      const correct = choix === question.bonneReponse;

      return {
        ...state,
        reponseChoisie: choix,

        score: correct
          ? state.score + 1
          : state.score,

        historique: [
          ...state.historique,
          {
            question: question.question,
            choix: choix,
            bonneReponse: question.bonneReponse,
            correct: correct
          }
        ]
      };
    }

    case "SUIVANTE":

      if (state.reponseChoisie === null) {
        return state;
      }

      if (state.index === state.questions.length - 1) {
        return {
          ...state,
          statut: "termine"
        };
      }

      return {
        ...state,
        index: state.index + 1,
        reponseChoisie: null
      };

    case "RECOMMENCER":
      return initialState;

    default:
      throw new Error("Action inconnue : " + action.type);
  }
}

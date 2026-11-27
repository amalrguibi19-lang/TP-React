
import { useReducer } from "react";

import QuestionCard from "./components/QuestionCard";

import { questions } from "./data/questions";

import {
  quizReducer,
  initialState
} from "./reducers/quizReducer";

function melangerQuestions(tableau) {

  const copie = [...tableau];

  for (let i = copie.length - 1; i > 0; i--) {

    const j = Math.floor(Math.random() * (i + 1));

    [copie[i], copie[j]] = [copie[j], copie[i]];
  }

  return copie;
}

function App() {

  const [state, dispatch] = useReducer(
    quizReducer,
    initialState
  );

  const { statut, index, score, historique } = state;

  const total = state.questions?.length || questions.length;

  const pourcentage = (score / total) * 100;

  // Ecran d'accueil
  if (statut === "accueil") {

    return (
      <div className="container">

        <h1>JavaScript Quiz</h1>

        <p>Bienvenue dans notre Quiz JavaScript !</p>

        <p>8 questions pour tester vos connaissances.</p>

        <button
          onClick={() =>
            dispatch({
              type: "DEMARRER",
              payload: melangerQuestions(questions)
            })
          }
        >
          Commencer le Quiz
        </button>

      </div>
    );
  }

  // Ecran des questions
  if (statut === "en_cours") {

    const question = state.questions[index];

    return (
      <div className="container">

        <h1>JavaScript Quiz</h1>

        <p>
          Question {index + 1} / {total}
        </p>

        <progress
          value={index + 1}
          max={total}
        />

        <QuestionCard
          question={question}
          reponseChoisie={state.reponseChoisie}
          dispatch={dispatch}
        />

        <p>Score : {score} / {total}</p>

      </div>
    );
  }

  // Ecran des resultats
  if (statut === "termine") {

    const questionsRatees = historique.filter(
      (h) => !h.correct
    );

    let message = "";

    if (pourcentage >= 75) {
      message = "Excellent !";
    }
    else if (pourcentage >= 50) {
      message = "Bien joué !";
    }
    else {
      message = "Continue à pratiquer !";
    }

    return (
      <div className="container">

        <h1>Résultat du Quiz</h1>

        <h2>{score} / {total}</h2>

        <h3>{pourcentage.toFixed(0)} %</h3>

        <h2>{message}</h2>

        <h3>Questions ratées :</h3>

        {questionsRatees.length === 0 ? (

          <p>Bravo ! Toutes les réponses sont correctes.</p>

        ) : (

          questionsRatees.map((q, index) => (

            <div key={index} className="wrong-question">

              <p>{q.question}</p>

              <p>
                Votre réponse : {state.questions.find(
                  (item) => item.question === q.question
                )?.choix[q.choix]}
              </p>

              <p>
                Bonne réponse : {state.questions.find(
                  (item) => item.question === q.question
                )?.choix[q.bonneReponse]}
              </p>

            </div>

          ))

        )}

        <button
          onClick={() => dispatch({ type: "RECOMMENCER" })}
        >
          Recommencer
        </button>

      </div>
    );
  }

}

export default App;

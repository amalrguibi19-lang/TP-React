
function QuestionCard({ question, reponseChoisie, dispatch }) {

  function choisirReponse(index) {
    dispatch({
      type: "REPONDRE",
      choix: index
    });
  }

  return (
    <div className="question-card">

      <h2>{question.question}</h2>

      <div className="choix">

        {question.choix.map((choix, index) => {

          let classe = "";

          if (reponseChoisie !== null) {

            if (index === question.bonneReponse) {
              classe = "correct";
            }

            else if (index === reponseChoisie) {
              classe = "incorrect";
            }
          }

          return (
            <button
              key={index}
              className={`choice-btn ${classe}`}
              disabled={reponseChoisie !== null}
              onClick={() => choisirReponse(index)}
            >
              {choix}
            </button>
          );
        })}

      </div>

      {reponseChoisie !== null && (
        <button
          className="next-btn"
          onClick={() => dispatch({ type: "SUIVANTE" })}
        >
          Suivante
        </button>
      )}

    </div>
  );
}

export default QuestionCard;

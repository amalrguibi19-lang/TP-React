
import { Link } from "react-router-dom";

function PageIntrouvable() {
  return (
    <div>
      <h1>404 - Page introuvable</h1>
      <p>La page que vous cherchez n'existe pas.</p>

      <Link to="/">
        Retour à l'accueil
      </Link>
    </div>
  );
}

export default PageIntrouvable;

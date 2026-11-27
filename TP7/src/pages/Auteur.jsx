
import { Link, useParams } from "react-router-dom";
import { auteurs, articles } from "../data/blog";

function Auteur() {
  const { id } = useParams();

  const auteur = auteurs.find(
    (a) => a.id === Number(id)
  );

  if (!auteur) {
    return <h2>Auteur introuvable !</h2>;
  }

  const articlesAuteur = articles.filter(
    (a) => a.auteurId === Number(id)
  );

  return (
    <div>
      <h1>{auteur.nom}</h1>

      <h3>Biographie :</h3>
      <p>{auteur.bio}</p>

      <h2>Ses articles :</h2>

      {articlesAuteur.length === 0 ? (
        <p>Aucun article pour cet auteur.</p>
      ) : (
        <div className="articles">
          {articlesAuteur.map((article) => (
            <div className="article-card" key={article.slug}>
              <h3>{article.titre}</h3>

              <Link to={`/articles/${article.slug}`}>
                Lire l'article
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Auteur;

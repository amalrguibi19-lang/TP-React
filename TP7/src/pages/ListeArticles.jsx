
import { Link } from "react-router-dom";
import { articles, auteurs } from "../data/blog";

function ListeArticles() {
  return (
    <div>
      <h1>Liste des articles</h1>

      <div className="articles">
        {articles.map((article) => {
          const auteur = auteurs.find(
            (a) => a.id === article.auteurId
          );

          return (
            <div className="article-card" key={article.slug}>
              <h2>{article.titre}</h2>

              <p>Date : {article.date}</p>
              <p>Auteur : {auteur?.nom}</p>

              <Link to={`/articles/${article.slug}`}>
                Lire l'article
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ListeArticles;

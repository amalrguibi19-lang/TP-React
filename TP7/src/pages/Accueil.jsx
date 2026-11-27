
import { Link } from "react-router-dom";
import { articles } from "../data/blog";

function Accueil() {
  // Trier les articles du plus récent au plus ancien
  const derniersArticles = [...articles]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  return (
    <div>
      <h1>Bienvenue sur mon Blog</h1>
      <p>Découvrez nos derniers articles.</p>

      <div className="articles">
        {derniersArticles.map((article) => (
          <div className="article-card" key={article.slug}>
            <h2>{article.titre}</h2>
            <p>Date : {article.date}</p>

            <Link to={`/articles/${article.slug}`}>
              Lire l'article
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Accueil;


import { Link, useParams } from "react-router-dom";
import { articles, auteurs } from "../data/blog";

function Article() {
  const { slug } = useParams();

  const article = articles.find(
    (a) => a.slug === slug
  );

  // Vérifier si l'article existe
  if (!article) {
    return <h2>Article introuvable !</h2>;
  }

  const auteur = auteurs.find(
    (a) => a.id === article.auteurId
  );

  return (
    <div className="article-detail">
      <h1>{article.titre}</h1>

      <p>Date : {article.date}</p>

      <p>{article.contenu}</p>

      <h3>Tags :</h3>

      <div className="tags">
        {article.tags.map((tag) => (
          <Link
            key={tag}
            to={`/tags/${tag}`}
            className="tag"
          >
            {tag}
          </Link>
        ))}
      </div>

      <p>
        Auteur :{" "}
        <Link to={`/auteurs/${article.auteurId}`}>
          {auteur?.nom}
        </Link>
      </p>
    </div>
  );
}

export default Article;

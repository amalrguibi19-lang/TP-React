
import { Link, useParams } from "react-router-dom";
import { articles } from "../data/blog";

function Tag() {
  const { tag } = useParams();

  const articlesTag = articles.filter(
    (article) =>
      article.tags.some(
        (t) => t.toLowerCase() === tag.toLowerCase()
      )
  );

  return (
    <div>
      <h1>Articles avec le tag : {tag}</h1>

      {articlesTag.length === 0 ? (
        <p>Aucun article trouvé pour ce tag.</p>
      ) : (
        <div className="articles">
          {articlesTag.map((article) => (
            <div className="article-card" key={article.slug}>
              <h2>{article.titre}</h2>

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

export default Tag;

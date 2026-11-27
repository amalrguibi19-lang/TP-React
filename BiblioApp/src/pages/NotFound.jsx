import { Link } from "react-router-dom";

export default function NotFound() {
  return <div className="not-found"><strong>404</strong><h1>Page introuvable</h1>
    <p className="page-subtitle">La page que vous recherchez n'existe pas ou a été déplacée.</p>
    <Link className="btn btn-primary" to="/">Retour au tableau de bord</Link></div>;
}
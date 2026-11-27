import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext.jsx";

export default function PreterLivre() {
  const { id } = useParams();
  const { livres, handlePreter } = useLibrary();
  const navigate = useNavigate();
  const livre = livres.find((item) => item.id === id);
  const today = new Date().toISOString().slice(0, 10);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  if (!livre) return <div className="empty-state"><h2>Livre introuvable</h2><button className="btn btn-primary" onClick={() => navigate("/livres")}>Retour au catalogue</button></div>;
  if (!livre.disponible) return <div className="empty-state"><h2>Ce livre est déjà emprunté.</h2><button className="btn btn-primary" onClick={() => navigate(`/livres/${id}`)}>Voir les détails</button></div>;

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    handlePreter(id, { eleve: data.eleve.trim(), dateSortie: today, dateRetourPrevue: data.dateRetour, rendu: false });
    navigate(`/livres/${id}`, { state: { flash: `Livre prêté à ${data.eleve}.` } });
  };

  return (
    <section className="form-page">
      <button className="back-link" onClick={() => navigate(-1)}>← Retour</button>
      <div className="page-heading compact"><div><p className="eyebrow">GESTION DES PRÊTS</p><h1>Prêter un livre</h1>
        <p className="page-subtitle">Livre sélectionné : <strong>{livre.titre}</strong></p></div></div>
      <form className="panel form-grid" onSubmit={handleSubmit(onSubmit)}>
        <div className="field full"><label>Nom de l'élève *</label>
          <input placeholder="Ex. Salma" {...register("eleve", { required: "Le nom de l'élève est obligatoire.", minLength: { value: 2, message: "Minimum 2 caractères." } })} />
          {errors.eleve && <small className="error">{errors.eleve.message}</small>}</div>
        <div className="field full"><label>Date de retour prévue *</label>
          <input type="date" min={today} {...register("dateRetour", { required: "La date de retour est obligatoire.", validate: (value) => value > today || "La date de retour doit être dans le futur." })} />
          {errors.dateRetour && <small className="error">{errors.dateRetour.message}</small>}</div>
        <div className="form-actions full"><button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>Annuler</button>
          <button className="btn btn-primary" disabled={isSubmitting}>{isSubmitting ? "Enregistrement..." : "Confirmer le prêt"}</button></div>
      </form>
    </section>
  );
}
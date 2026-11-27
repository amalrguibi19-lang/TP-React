import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext.jsx";

export default function NouveauLivre() {
  const { dispatch } = useLibrary();
  const navigate = useNavigate();
  const titreRef = useRef(null);
  const anneeActuelle = new Date().getFullYear();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { genre: "Roman", annee: anneeActuelle }
  });

  useEffect(() => { titreRef.current?.focus(); }, []);

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const livre = {
      id: crypto.randomUUID(),
      titre: data.titre.trim(),
      auteur: data.auteur.trim(),
      genre: data.genre,
      annee: Number(data.annee),
      disponible: true,
      prets: []
    };
    dispatch({ type: "AJOUTER_LIVRE", payload: livre });
    navigate("/livres", { state: { flash: `Le livre « ${livre.titre} » a été ajouté avec succès.` } });
  };

  return (
    <section className="form-page">
      <button className="back-link" onClick={() => navigate(-1)}>← Retour</button>
      <div className="page-heading compact"><div><p className="eyebrow">NOUVELLE ENTRÉE</p><h1>Ajouter un livre</h1>
        <p className="page-subtitle">Complétez les informations du nouvel ouvrage.</p></div></div>
      <form className="panel form-grid" onSubmit={handleSubmit(onSubmit)}>
        <div className="field full"><label>Titre du livre *</label>
          <input {...register("titre", { required: "Le titre est obligatoire.", minLength: { value: 2, message: "Le titre doit contenir au moins 2 caractères." } })} ref={(e) => { register("titre").ref(e); titreRef.current = e; }} placeholder="Ex. Le Petit Prince" />
          {errors.titre && <small className="error">{errors.titre.message}</small>}</div>
        <div className="field"><label>Auteur *</label>
          <input {...register("auteur", { required: "L'auteur est obligatoire.", minLength: { value: 2, message: "Minimum 2 caractères." } })} placeholder="Nom de l'auteur" />
          {errors.auteur && <small className="error">{errors.auteur.message}</small>}</div>
        <div className="field"><label>Genre *</label>
          <select {...register("genre", { required: "Choisissez un genre." })}>
            <option>Roman</option><option>Littérature</option><option>Informatique</option><option>Histoire</option><option>Science</option>
          </select>
          {errors.genre && <small className="error">{errors.genre.message}</small>}</div>
        <div className="field"><label>Année de publication *</label>
          <input type="number" {...register("annee", { valueAsNumber: true, required: "L'année est obligatoire.", min: { value: 1, message: "Année invalide." }, max: { value: anneeActuelle, message: `L'année ne peut pas dépasser ${anneeActuelle}.` } })} />
          {errors.annee && <small className="error">{errors.annee.message}</small>}</div>
        <div className="form-actions full"><button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>Annuler</button>
          <button className="btn btn-primary" disabled={isSubmitting}>{isSubmitting ? "Enregistrement..." : "Enregistrer le livre"}</button></div>
      </form>
    </section>
  );
}
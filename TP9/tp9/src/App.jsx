
import { useState } from "react";
import { useForm } from "react-hook-form";
import "./App.css";

export default function App() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      personnes: 2,
      chambre: "simple",
      petitDejeuner: false,
    },
  });

  const [recap, setRecap] = useState(null);

  // Lire les valeurs du formulaire
  const arrivee = watch("arrivee");
  const depart = watch("depart");
  const chambre = watch("chambre");
  const petitDejeuner = watch("petitDejeuner");
  const personnes = watch("personnes");

  // Prix des chambres
  const prixChambres = {
    simple: 400,
    double: 600,
    suite: 1200,
  };

  // Calculer le nombre de nuits
  let nuits = 0;

  if (arrivee && depart) {
    const date1 = new Date(arrivee);
    const date2 = new Date(depart);
    const difference = date2 - date1;

    nuits = difference > 0
      ? difference / (1000 * 60 * 60 * 24)
      : 0;
  }

  // Calculer le prix total
  const prixNuit = prixChambres[chambre] || 400;
  const supplement = petitDejeuner ? 80 : 0;
  const total = nuits * (prixNuit + supplement);

  // Soumission du formulaire
  async function onSubmit(data) {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setRecap({
      ...data,
      nuits,
      total,
      prixNuit,
    });

    reset({
      personnes: 2,
      chambre: "simple",
      petitDejeuner: false,
    });
  }

  return (
    <div className="container">
      <h1>Réservation d'hôtel</h1>

      <form onSubmit={handleSubmit(onSubmit)}>

        <label>Nom complet :</label>
        <input
          type="text"
          placeholder="Entrez votre nom"
          {...register("nom", {
            required: "Le nom est obligatoire.",
            minLength: {
              value: 3,
              message: "Minimum 3 caractères.",
            },
          })}
        />
        {errors.nom && (
          <p className="erreur">{errors.nom.message}</p>
        )}

        <label>Téléphone :</label>
        <input
          type="tel"
          placeholder="06XXXXXXXX"
          {...register("telephone", {
            required: "Le téléphone est obligatoire.",
            pattern: {
              value: /^(06|07)[0-9]{8}$/,
              message: "Entrez un numéro de 10 chiffres commençant par 06 ou 07.",
            },
          })}
        />
        {errors.telephone && (
          <p className="erreur">{errors.telephone.message}</p>
        )}

        <label>Date d'arrivée :</label>
        <input
          type="date"
          {...register("arrivee", {
            required: "La date d'arrivée est obligatoire.",
            validate: (value) =>
              value >= new Date().toLocaleDateString("en-CA") ||
              "La date d'arrivée ne doit pas être dans le passé.",
          })}
        />
        {errors.arrivee && (
          <p className="erreur">{errors.arrivee.message}</p>
        )}

        <label>Date de départ :</label>
        <input
          type="date"
          {...register("depart", {
            required: "La date de départ est obligatoire.",
            validate: (value) =>
              !arrivee ||
              value > arrivee ||
              "La date de départ doit être après la date d'arrivée.",
          })}
        />
        {errors.depart && (
          <p className="erreur">{errors.depart.message}</p>
        )}

        <label>Type de chambre :</label>

        <div className="options">
          <label>
            <input
              type="radio"
              value="simple"
              {...register("chambre")}
            />
            Simple - 400 DH
          </label>

          <label>
            <input
              type="radio"
              value="double"
              {...register("chambre")}
            />
            Double - 600 DH
          </label>

          <label>
            <input
              type="radio"
              value="suite"
              {...register("chambre")}
            />
            Suite - 1200 DH
          </label>
        </div>

        <label>Nombre de personnes :</label>
        <input
          type="number"
          {...register("personnes", {
            valueAsNumber: true,
            required: "Le nombre de personnes est obligatoire.",
            min: {
              value: 1,
              message: "Minimum 1 personne.",
            },
            max: {
              value: 4,
              message: "Maximum 4 personnes.",
            },
          })}
        />
        {errors.personnes && (
          <p className="erreur">{errors.personnes.message}</p>
        )}

        <label className="checkbox">
          <input
            type="checkbox"
            {...register("petitDejeuner")}
          />
          Petit-déjeuner (+80 DH par nuit)
        </label>

        <div className="prix">
          <h3>Résumé du prix</h3>
          <p>Nombre de nuits : {nuits}</p>
          <p>Prix par nuit : {prixNuit} DH</p>
          <p>Petit-déjeuner : {supplement} DH / nuit</p>
          <h2>Total : {total} DH</h2>
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Envoi en cours..." : "Réserver"}
        </button>
      </form>

      {recap && (
        <div className="recap">
          <h2>Réservation confirmée !</h2>
          <p>Nom : {recap.nom}</p>
          <p>Téléphone : {recap.telephone}</p>
          <p>Arrivée : {recap.arrivee}</p>
          <p>Départ : {recap.depart}</p>
          <p>Chambre : {recap.chambre}</p>
          <p>Personnes : {recap.personnes}</p>
          <p>Petit-déjeuner : {recap.petitDejeuner ? "Oui" : "Non"}</p>
          <p>Nombre de nuits : {recap.nuits}</p>
          <h3>Total : {recap.total} DH</h3>
        </div>
      )}
    </div>
  );
}

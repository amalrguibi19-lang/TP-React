import cleanCode from "../images/clean-code.png";
import etranger from "../images/etranger.png";
import javascript from "../images/javascript.png";
import lesMiserables from "../images/les-miserables.png";
import petitPrince from "../images/petit-prince.png";
import python from "../images/python.png";
export const seedBooks = [
  {
    id: "b1",
    titre: "Le Petit Prince",
    auteur: "Antoine de Saint-Exupéry",
    genre: "Roman",
    annee: 1943,
    disponible: true,
    image: petitPrince,
    prets: []
  },
  {
    id: "b2",
    titre: "L'Étranger",
    auteur: "Albert Camus",
    genre: "Littérature",
    annee: 1942,
    disponible: false,
    image: etranger,
    prets: [
      {
        eleve: "Salma",
        dateSortie: "2026-11-20",
        dateRetourPrevue: "2026-11-25",
        rendu: false
      }
    ]
  },
  {
    id: "b3",
    titre: "Clean Code",
    auteur: "Robert C. Martin",
    genre: "Informatique",
    annee: 2008,
    disponible: true,
    image: cleanCode,
    prets: []
  },
  {
    id: "b4",
    titre: "Les Misérables",
    auteur: "Victor Hugo",
    genre: "Roman",
    annee: 1862,
    disponible: true,
    image: lesMiserables,
    prets: []
  },
  {
    id: "b5",
    titre: "JavaScript pour les débutants",
    auteur: "N. Martin",
    genre: "Informatique",
    annee: 2021,
    disponible: true,
    image: javascript,
    prets: []
  }
];

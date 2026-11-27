# BiblioApp — Gestion de bibliothèque

Application React de gestion d'une petite bibliothèque de classe. Les données sont conservées dans `localStorage` (aucun serveur nécessaire).

## Installation

```bash
npm install
npm run dev
```

Ouvrir l'adresse affichée par Vite (généralement http://localhost:5173).

## Fonctionnalités

- Tableau de bord : nombre de livres, livres prêtés, retards et genre le plus emprunté.
- Catalogue : recherche par titre/auteur, filtre par genre et disponibilité.
- Ajout d'un livre avec validation.
- Fiche détaillée, historique des prêts, prêt, retour et suppression avec confirmation.
- Sauvegarde automatique dans `localStorage`.
- Thème clair/sombre.
- Message flash après ajout ou prêt.
- Page 404.

## Tableau Hook → fichier → rôle

| Hook / notion | Fichier | Rôle |
|---|---|---|
| props | `BookCard.jsx`, `StatCard.jsx`, `GenreBadge.jsx` | Transmettre les données aux composants |
| useState | `Livres.jsx`, `ThemeContext.jsx` | Recherche, filtres et thème |
| useReducer | `libraryReducer.js` | Centraliser les actions sur les livres |
| useContext | `LibraryContext.jsx`, `ThemeContext.jsx` | Partager les données et le thème |
| useEffect | `LibraryContext.jsx`, `ThemeContext.jsx`, `Navbar.jsx` | localStorage et titre du document |
| useRef | `Livres.jsx`, `NouveauLivre.jsx` | Focus de recherche et du titre |
| useMemo | `Livres.jsx`, `Dashboard.jsx`, `DetailLivre.jsx` | Mémoriser les listes et statistiques calculées |
| useCallback | `LibraryContext.jsx` | Stabiliser les fonctions de prêt et suppression |
| React.memo | `BookCard.jsx` | Éviter des rendus inutiles |
| BrowserRouter / Routes / NavLink | `main.jsx`, `App.jsx`, `Navbar.jsx` | Navigation |
| useParams | `DetailLivre.jsx`, `PreterLivre.jsx` | Lire l'identifiant du livre |
| useNavigate | pages | Navigation et redirections |
| useLocation | `DetailLivre.jsx`, `Livres.jsx` | Lire les messages transmis par state |
| useForm | `NouveauLivre.jsx`, `PreterLivre.jsx` | Validation des formulaires |

## Démonstration conseillée (5 minutes)

1. Ouvrir le tableau de bord et présenter les statistiques.
2. Ouvrir le catalogue, rechercher un livre et appliquer les filtres.
3. Ajouter un livre.
4. Prêter le livre à un élève avec une date de retour.
5. Afficher sa fiche et rendre le livre.
6. Recharger la page pour vérifier la persistance `localStorage`.

## Commits Git suggérés

```bash
git init
git add .
git commit -m "Initialiser le projet BiblioApp"
git add .
git commit -m "Ajouter les contextes et le reducer"
git add .
git commit -m "Créer le tableau de bord"
git add .
git commit -m "Créer le catalogue et les filtres"
git add .
git commit -m "Ajouter les formulaires de livre et de prêt"
git add .
git commit -m "Ajouter la fiche livre et l'historique"
git add .
git commit -m "Finaliser le design et le README"
```

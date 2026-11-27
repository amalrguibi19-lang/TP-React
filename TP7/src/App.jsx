
import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Accueil from "./pages/Accueil";
import ListeArticles from "./pages/ListeArticles";
import Article from "./pages/Article";
import Auteur from "./pages/Auteur";
import Tag from "./pages/Tag";
import PageIntrouvable from "./pages/PageIntrouvable";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Accueil />} />

        <Route path="articles" element={<ListeArticles />} />

        <Route path="articles/:slug" element={<Article />} />

        <Route path="auteurs/:id" element={<Auteur />} />

        <Route path="tags/:tag" element={<Tag />} />

        <Route path="*" element={<PageIntrouvable />} />
      </Route>
    </Routes>
  );
}

export default App;

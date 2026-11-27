
const categories = [
  "Informatique",
  "Téléphone",
  "Accessoires",
  "Vêtements",
  "Maison"
];

export const produits = Array.from(
  { length: 5000 },
  (_, index) => ({
    id: index + 1,
    nom: `Produit ${index + 1}`,
    categorie: categories[index % 5],
    prix: 10 + ((index * 37) % 4991),
    stock: (index * 7) % 31
  })
);

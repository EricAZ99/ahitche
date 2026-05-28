export type Product = {
  name: string;
  desc: string;
  price: number;
  was: number;
  stock: number;
  rating: string;
  image: string;
  category: string;
};

export const products: Product[] = [
  {
    name: "Pagne Wax Premium 6 yards",
    desc: "Coton 100% • Tissé à Cotonou • Motif Akwaba",
    price: 38,
    was: 48,
    stock: 23,
    rating: "4,8/5 (220)",
    image: "/assets/pagne.jpg",
    category: "textile",
  },
  {
    name: "Pagne Wax 6y",
    desc: "Bleu indigo • 6 yards • Coton premium",
    price: 32,
    was: 49,
    stock: 15,
    rating: "4,7/5 (180)",
    image: "/assets/pagne.jpg",
    category: "textile",
  },
  {
    name: "Beurre de karité brut 500g",
    desc: "Pur, non raffiné • Coopérative de Natitingou • Récolte 2026",
    price: 14,
    was: 19,
    stock: 142,
    rating: "4,9/5 (679)",
    image: "/assets/beurre_de_karite.jpg",
    category: "cosmetique",
  },
  {
    name: "Beurre de karité 1kg",
    desc: "Brut • Natitingou • Pot verre",
    price: 24,
    was: 39,
    stock: 60,
    rating: "4,8/5 (310)",
    image: "/assets/beurre_de_karite.jpg",
    category: "cosmetique",
  },
  {
    name: "Statuette Bochio sculptée",
    desc: "Bois d'iroko • Artisan d'Abomey • Pièce unique",
    price: 89,
    was: 110,
    stock: 4,
    rating: "4,7/5 (88)",
    image: "/assets/Statuette_Bochio_sculptée.jpg",
    category: "artisanat",
  },
  {
    name: "Masque Guèlèdè",
    desc: "Bois sculpté • Kétou • Pièce unique",
    price: 145,
    was: 199,
    stock: 2,
    rating: "4,9/5 (54)",
    image: "/assets/Statuette_Bochio_sculptée.jpg",
    category: "artisanat",
  },
  {
    name: "Café d'Agonlin moulu 250g",
    desc: "Arabica • Torréfaction artisanale • DLC 12/2026",
    price: 9,
    was: 12,
    stock: 86,
    rating: "4,8/5 (412)",
    image: "/assets/cafe.jpg",
    category: "agroalimentaire",
  },
  {
    name: "Ananas pain de sucre",
    desc: "Allada • Bio • Carton de 6 • DLC 02/26",
    price: 18,
    was: 25,
    stock: 40,
    rating: "4,6/5 (95)",
    image: "/assets/cafe.jpg",
    category: "agroalimentaire",
  },
  {
    name: "Ananas pain de sucre",
    desc: "Allada • Bio • Carton de 6 • DLC 02/26",
    price: 18,
    was: 25,
    stock: 40,
    rating: "4,6/5 (95)",
    image: "/assets/cafe.jpg",
    category: "accessoires",
  },
  {
    name: "Bonnet",
    desc: "•",
    price: 1800,
    was: 25,
    stock: 40,
    rating: "4,6/5 (95)",
    image: "/assets/bonnet.jpg",
    category: "accessoires",
  },
  {
    name: "Lumière",
    desc: "•",
    price: 1800,
    was: 25,
    stock: 40,
    rating: "4,6/5 (95)",
    image: "/assets/lumirer.jpg",
    category: "decoration",
  },
  {
    name: "Déco",
    desc: "•",
    price: 1800,
    was: 25,
    stock: 40,
    rating: "4,6/5 (95)",
    image: "/assets/deco_afric1.jpg",
    category: "decoration",
  },
];

export const categories = [
  { label: "Bons plans", slug: "bons-plans", icon: true },
  { label: "Artisanat", slug: "artisanat" },
  { label: "Textile", slug: "textile" },
  { label: "Agroalimentaire", slug: "agroalimentaire" },
  { label: "Cosmétique", slug: "cosmetique" },
  { label: "Accessoires", slug: "accessoires" },
  { label: "Décoration", slug: "decoration" },
  { label: "Autres", slug: "autres" },
];

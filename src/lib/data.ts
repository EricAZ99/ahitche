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
    price: 7500,
    was: 9000,
    stock: 23,
    rating: "4,8/5 (220)",
    image: "/assets/pagne_1.jpg",
    category: "textile",
  },
  {
    name: "Kluiklui",
    desc: "Nourriture • 40 unités",
    price: 800,
    was: 1000,
    stock: 15,
    rating: "4,7/5 (180)",
    image: "/assets/kluiklui.jpg",
    category: "agroalimentaire",
  },
  {
    name: "Chaussures et pagnes",
    desc: "Coton 100% • Tissé à Cotonou",
    price: 10000,
    was: 15000,
    stock: 142,
    rating: "4,9/5 (679)",
    image: "/assets/design_local.jpg",
    category: "cosmetique",
  },
  {
    name: "Beurre de karité 1kg",
    desc: "Brut • Natitingou • Pot verre",
    price: 1200,
    was: 1400,
    stock: 60,
    rating: "4,8/5 (310)",
    image: "/assets/beurre_de_karite.jpg",
    category: "cosmetique",
  },
  {
    name: "Statuette Bochio sculptée",
    desc: "Bois d'iroko • Artisan d'Abomey • Pièce unique",
    price: 20000,
    was: 30000,
    stock: 4,
    rating: "4,7/5 (88)",
    image: "/assets/Statuette_Bochio_sculptée.jpg",
    category: "artisanat",
  },
  {
    name: "Masque Guèlèdè",
    desc: "Bois sculpté • Kétou • Pièce unique",
    price: 14500,
    was: 17000,
    stock: 2,
    rating: "4,9/5 (54)",
    image: "/assets/statuette_bochio_sculptee.jpg",
    category: "artisanat",
  },
  {
    name: "Café d'Agonlin moulu 250g",
    desc: "Arabica • Torréfaction artisanale • DLC 12/2026",
    price: 900,
    was: 1200,
    stock: 86,
    rating: "4,8/5 (412)",
    image: "/assets/cafe.jpg",
    category: "agroalimentaire",
  },
  {
    name: "Ananas",
    desc: "Allada • Bio • Carton de 6 • DLC 02/26",
    price: 300,
    was: 400,
    stock: 40,
    rating: "4,6/5 (95)",
    image: "/assets/ananas.jpg",
    category: "agroalimentaire",
  },
  {
    name: "Boucles d'oreilles",
    desc: "Allada • Bio • Carton de 6 • DLC 02/26",
    price: 1800,
    was: 2000,
    stock: 40,
    rating: "4,6/5 (95)",
    image: "/assets/bouclesoreilles.jpg",
    category: "accessoires",
  },
  {
    name: "Bonnet",
    desc: "•",
    price: 1200,
    was: 1500,
    stock: 40,
    rating: "4,6/5 (95)",
    image: "/assets/bonnet.jpg",
    category: "accessoires",
  },
  {
    name: "Lumière",
    desc: "•",
    price: 28000,
    was: 35000,
    stock: 40,
    rating: "4,6/5 (95)",
    image: "/assets/lumirer.jpg",
    category: "decoration",
  },
  {
    name: "Déco",
    desc: "•",
    price: 40000,
    was: 60000,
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

/**
 * Contenu de démonstration : catégories, produits, avis.
 * Les images locales correspondantes sont dans /public/images.
 */

/* ------------------------------- CATÉGORIES ------------------------------- */

export type CategoryId = "sacs" | "bijoux" | "textile" | "maison";

export type Category = {
  id: CategoryId;
  label: string;
  description: string;
  image: string;
};

export const CATEGORIES: Category[] = [
  {
    id: "sacs",
    label: "Sacs",
    description: "Cuir, raphia & wax",
    image: "/images/cabas-wax.jpg",
  },
  {
    id: "bijoux",
    label: "Bijoux",
    description: "Laiton, perles & argent",
    image: "/images/collier-perles.jpg",
  },
  {
    id: "textile",
    label: "Textile",
    description: "Bazin, bogolan & indigo",
    image: "/images/kimono-textile.jpg",
  },
  {
    id: "maison",
    label: "Maison",
    description: "Vannerie & déco",
    image: "/images/coussin-indigo.jpg",
  },
];

/* --------------------------------- PRODUITS ------------------------------- */

export type Product = {
  id: string;
  name: string;
  detail: string; // matière / précision courte
  price: number; // en FCFA
  category: CategoryId;
  image: string;
  badge?: "Nouveau" | "Pièce unique" | "Best-seller";
};

export const PRODUCTS: Product[] = [
  {
    id: "cabas-wax",
    name: "Cabas Sira",
    detail: "Wax & cuir pleine fleur",
    price: 28000,
    category: "sacs",
    image: "/images/cabas-wax.jpg",
    badge: "Best-seller",
  },
  {
    id: "pochette-raphia",
    name: "Pochette Awa",
    detail: "Raphia tressé main",
    price: 15000,
    category: "sacs",
    image: "/images/pochette-raphia.jpg",
  },
  {
    id: "creoles-laiton",
    name: "Créoles Soleil",
    detail: "Laiton martelé",
    price: 12000,
    category: "bijoux",
    image: "/images/creoles.jpg",
    badge: "Nouveau",
  },
  {
    id: "collier-krobo",
    name: "Collier Ndeye",
    detail: "Perles de verre recyclé",
    price: 18000,
    category: "bijoux",
    image: "/images/collier-perles.jpg",
  },
  {
    id: "foulard-bazin",
    name: "Foulard Teranga",
    detail: "Bazin teint à la main",
    price: 14000,
    category: "textile",
    image: "/images/foulard-textile.jpg",
  },
  {
    id: "kimono-bogolan",
    name: "Kimono Bamako",
    detail: "Bogolan, coupe ample",
    price: 35000,
    category: "textile",
    image: "/images/kimono-textile.jpg",
    badge: "Pièce unique",
  },
  {
    id: "panier-thies",
    name: "Panier Thiès",
    detail: "Vannerie en herbe & plastique recyclé",
    price: 22000,
    category: "maison",
    image: "/images/panier.jpg",
    badge: "Best-seller",
  },
  {
    id: "coussin-indigo",
    name: "Coussin Indigo",
    detail: "Coton brodé, 45 × 45 cm",
    price: 16000,
    category: "maison",
    image: "/images/coussin-indigo.jpg",
  },
];

/** 28000 → "28 000 FCFA" */
export const formatPrice = (price: number) =>
  `${new Intl.NumberFormat("fr-FR").format(price).replace(/ | /g, " ")} FCFA`;

/* ---------------------------------- AVIS ---------------------------------- */

export type Testimonial = { name: string; city: string; text: string; product: string; rating: number };

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Mariama S.",
    city: "Dakar",
    text: "Le cabas est encore plus beau en vrai. Commande sur WhatsApp, livré le lendemain, payé à la porte. Simple et rassurant.",
    product: "Cabas Sira",
    rating: 5,
  },
  {
    name: "Claire D.",
    city: "Saint-Louis",
    text: "Des finitions impeccables et un vrai savoir-faire. On sent que chaque pièce a été faite avec soin. J'ai déjà recommandé pour offrir.",
    product: "Créoles Soleil",
    rating: 5,
  },
  {
    name: "Ousmane K.",
    city: "Thiès",
    text: "Le panier a trouvé sa place dans notre salon. Très bon conseil pour choisir la taille, l'équipe répond vite.",
    product: "Panier Thiès",
    rating: 5,
  },
];

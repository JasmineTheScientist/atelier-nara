/**
 * ============================================================
 *  CONFIGURATION CENTRALE DE LA BOUTIQUE
 *  Tout ce qui est propre au client se modifie ICI.
 * ============================================================
 */

// TODO: remplacer par le numéro réel du client avant mise en production
// Format international SANS "+", SANS espaces (ex : Sénégal 221 + numéro).
export const WHATSAPP_NUMBER = "221770000000";

/** Message par défaut (boutons "Commander" génériques, contact) */
export const WHATSAPP_DEFAULT_MESSAGE = "Bonjour, je souhaite passer une commande chez Atelier Nara";

/** Construit un lien WhatsApp avec n'importe quel message pré-rempli */
export const whatsappLink = (message: string = WHATSAPP_DEFAULT_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/** Message propre à un produit : "Bonjour, je souhaite commander : Nom - Prix" */
export const productOrderLink = (name: string, priceLabel: string) =>
  whatsappLink(`Bonjour, je souhaite commander : ${name} - ${priceLabel}`);

/** URL publique du site (SEO / Open Graph) — à mettre à jour après déploiement */
export const SITE_URL = "https://atelier-nara.vercel.app";

export const SHOP = {
  name: "Atelier Nara",
  tagline: "Accessoires & artisanat faits main",
  description:
    "Atelier Nara, concept-store d'accessoires et d'artisanat faits main à Dakar : sacs, bijoux, textiles et objets déco. Commande sur WhatsApp, paiement à la livraison.",
  // Coordonnées de démonstration (fictives)
  address: { street: "24 rue Carnot, Plateau", city: "Dakar", country: "Sénégal" },
  phoneDisplay: "+221 77 000 00 00",
  email: "bonjour@ateliernara.sn",
  openingHours: "Du mardi au samedi · 10h – 19h",
  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
  },
  foundedYear: 2019,
} as const;

export const FULL_ADDRESS = `${SHOP.address.street}, ${SHOP.address.city}, ${SHOP.address.country}`;

/** Lien Google Maps vers la boutique */
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(FULL_ADDRESS)}`;

/** Texte du bandeau d'annonce en haut de page */
export const ANNOUNCEMENT = "Livraison offerte à Dakar dès 30 000 FCFA · Paiement à la livraison";

/** Liens de navigation (ancres) */
export const NAV_LINKS = [
  { href: "#categories", label: "Univers" },
  { href: "#produits", label: "Boutique" },
  { href: "#histoire", label: "Notre histoire" },
  { href: "#avis", label: "Avis" },
  { href: "#contact", label: "Contact" },
] as const;

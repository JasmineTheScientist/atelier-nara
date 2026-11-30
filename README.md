# Atelier Nara — site vitrine de boutique

Site one-page pour une boutique fictive d'accessoires et d'artisanat faits main.
Style concept-store, mobile-first, 100 % statique. Commande par WhatsApp, paiement à la livraison.

> **Projet de démonstration.** La boutique, les produits, les avis clients, les coordonnées et le numéro WhatsApp sont fictifs. Les photos illustrent la collection de démonstration.

**🔗 Démo en ligne : [atelier-nara.vercel.app](https://atelier-nara.vercel.app)** 

![Aperçu du site Atelier Nara](docs/apercu.png)

---

## Fonctionnalités

- **Commande produit par WhatsApp** : chaque bouton génère son propre message (`Bonjour, je souhaite commander : Cabas Sira - 28 000 FCFA`)
- **Filtre par catégorie** côté client : via les cartes « univers » (qui font défiler jusqu'à la boutique) ou via les onglets
- Bandeau de réassurance, notre histoire, avis clients, bloc contact
- Bouton WhatsApp flottant sur mobile, navbar sticky avec bandeau d'annonce
- Cartes produits avec effet hover discret, animations au scroll

## Choix techniques

- **Stack** — Next.js 16 (App Router), TypeScript, Tailwind CSS, lucide-react
- **Performance** — Rendu 100 % statique, image du hero préchargée, AVIF/WebP via `next/image`, polices auto-hébergées (`next/font`), aucune librairie d'état ni d'animation (`useState` + IntersectionObserver)
- **Accessibilité** — Contrastes vérifiés WCAG AA (l'or clair n'est utilisé en texte que sur fond noir), navigation clavier, lien d'évitement, `aria-pressed` et `aria-live` sur les filtres, respect de `prefers-reduced-motion`
- **SEO** — Métadonnées complètes, Open Graph, données structurées schema.org `Store` + catalogue
- **Maintenance** — Contenu centralisé dans deux fichiers (`lib/constants.ts`, `lib/data.ts`) : ajouter un produit met à jour le filtre et le message WhatsApp automatiquement

---

## Lancer le projet

Prérequis : **Node.js 20.9+**

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production
```

## Déployer sur Vercel

1. Pousser le dépôt sur GitHub.
2. Sur [vercel.com](https://vercel.com) : **Add New… → Project** → importer le dépôt → **Deploy** (réglages par défaut).
3. Mettre à jour `SITE_URL` dans `lib/constants.ts` avec l'URL obtenue.

## Réutiliser ce template

- **Numéro WhatsApp et messages pré-remplis** — `lib/constants.ts` : `WHATSAPP_NUMBER`, `WHATSAPP_DEFAULT_MESSAGE`, `productOrderLink()`
- **Nom, adresse, réseaux, bandeau d'annonce et SEO** — `lib/constants.ts` : `SHOP`, `ANNOUNCEMENT`, `SITE_URL`
- **Catégories, produits et avis** — `lib/data.ts`
- **Arguments de réassurance** — `components/Reassurance.tsx`
- **Images** — `public/images/`, puis chemins dans `lib/data.ts`, `Hero.tsx` et `About.tsx`
- **Couleurs et polices** — `tailwind.config.ts` et `app/layout.tsx`

Le numéro WhatsApp s'écrit au format international, sans `+` ni espaces (ex. `221771234567`). Pour un vrai site, remplacer les avis de démonstration par de vrais avis clients.

## Structure

```
app/          layout (SEO, polices), page, styles, mentions légales
components/   Navbar, Logo, Hero, Reassurance, Shop, CategoryCard,
              ProductCard, About, Testimonials, Contact, Footer,
              WhatsAppFloat, SectionHeading, Reveal
lib/          constants.ts (configuration), data.ts (contenu)
```

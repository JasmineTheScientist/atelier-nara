import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Reassurance from "@/components/Reassurance";
import Shop from "@/components/Shop";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { SHOP, SITE_URL } from "@/lib/constants";
import { PRODUCTS } from "@/lib/data";

/* Données structurées schema.org : boutique + catalogue (aide au référencement) */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: SHOP.name,
  description: SHOP.description,
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    streetAddress: SHOP.address.street,
    addressLocality: SHOP.address.city,
    addressCountry: "SN",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Catalogue",
    itemListElement: PRODUCTS.map((p) => ({
      "@type": "Offer",
      price: p.price,
      priceCurrency: "XOF",
      itemOffered: { "@type": "Product", name: p.name, description: p.detail },
    })),
  },
};

export default function Home() {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sand"
      >
        Aller au contenu
      </a>
      <Navbar />
      <main id="contenu">
        <Hero />
        <Reassurance />
        {/* Catégories + produits partagent le même filtre → regroupés dans <Shop /> */}
        <Shop />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SHOP, SITE_URL } from "@/lib/constants";

/* Polices auto-hébergées par next/font : zéro requête externe, zéro décalage de mise en page */
const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-display",
  display: "swap",
});
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const title = `${SHOP.name} — ${SHOP.tagline} à Dakar`;

/* SEO complet : title, description, Open Graph, Twitter */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${SHOP.name}` },
  description: SHOP.description,
  keywords: ["artisanat Dakar", "accessoires faits main", "sac wax", "bijoux laiton", "concept store", "Atelier Nara"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: SHOP.name,
    title,
    description: SHOP.description,
    images: [{ url: "/images/hero-sac.jpg", alt: "Sac à main en cuir bleu — Atelier Nara" }],
  },
  twitter: { card: "summary_large_image", title, description: SHOP.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F6F1EA",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable}`}>
      <head>
        {/* Sans JavaScript, le contenu animé reste visible */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}

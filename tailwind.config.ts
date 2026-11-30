import type { Config } from "tailwindcss";

/**
 * Palette concept-store : beige lin, noir encre, touche dorée.
 * Règle d'accessibilité : l'or clair (gold) n'est utilisé en texte QUE sur fond noir ;
 * sur fond clair on utilise gold-dark. Toutes les paires texte/fond respectent WCAG AA.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sand: {
          DEFAULT: "#F6F1EA", // fond principal
          200: "#EDE5DA", // fond alterné / vignettes produits
          300: "#DFD4C5", // bordures
        },
        ink: {
          DEFAULT: "#141210", // texte principal, boutons, sections sombres
          800: "#211E1B",
          700: "#2E2A26",
        },
        stone: "#5E554B", // texte secondaire sur sable (6.5:1)
        mist: "#BFB5A8", // texte secondaire sur noir (9.3:1)
        gold: {
          DEFAULT: "#C9A45C", // accent sur noir (8.0:1)
          dark: "#7A5B22", // accent sur sable (5.6:1)
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(20,18,16,.04), 0 8px 24px -10px rgba(20,18,16,.12)",
        lift: "0 2px 6px rgba(20,18,16,.05), 0 24px 48px -16px rgba(20,18,16,.25)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up .7s cubic-bezier(.2,.7,.2,1) both",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;

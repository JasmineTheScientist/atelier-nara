import Link from "next/link";
import { NAV_LINKS, SHOP, whatsappLink } from "@/lib/constants";
import { CATEGORIES } from "@/lib/data";
import Logo from "./Logo";

/** Footer : marque, liens, univers, mentions légales, copyright */
export default function Footer() {
  return (
    <footer className="bg-ink pb-24 pt-16 text-mist md:pb-10">
      <div className="container-site">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed">{SHOP.tagline}. Pièces durables, en petites séries, livrées partout au Sénégal.</p>
          </div>

          <nav aria-label="Navigation du pied de page">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Navigation</p>
            <ul className="mt-4 space-y-3 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition hover:text-sand">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Univers</p>
            <ul className="mt-4 space-y-3 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <a href="#categories" className="transition hover:text-sand">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Aide</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={whatsappLink("Bonjour, j'ai une question sur la livraison")} target="_blank" rel="noopener noreferrer" className="transition hover:text-sand">
                  Livraison
                </a>
              </li>
              <li>
                <a href={whatsappLink("Bonjour, je souhaite échanger un article")} target="_blank" rel="noopener noreferrer" className="transition hover:text-sand">
                  Échanges
                </a>
              </li>
              <li>
                <Link href="/mentions-legales" className="transition hover:text-sand">
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-8 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SHOP.name}. Tous droits réservés.
          </p>
          <p>Prix en FCFA · Paiement à la livraison</p>
        </div>
      </div>
    </footer>
  );
}

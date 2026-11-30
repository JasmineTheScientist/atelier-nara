"use client";

import { useEffect, useState } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { ANNOUNCEMENT, NAV_LINKS, whatsappLink } from "@/lib/constants";
import Logo from "./Logo";

/**
 * Bandeau d'annonce (défile avec la page) + navbar sticky.
 * La navbar gagne une ombre légère dès qu'on scrolle ; menu burger sur mobile.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <p className="bg-ink px-4 py-2.5 text-center text-xs font-medium tracking-wide text-gold">{ANNOUNCEMENT}</p>

      <header
        className={`sticky top-0 z-50 border-b bg-sand/90 backdrop-blur-md transition-shadow duration-300 ${
          scrolled || open ? "border-sand-300 shadow-soft" : "border-transparent"
        }`}
      >
        <nav className="container-site flex h-16 items-center justify-between gap-4 md:h-20" aria-label="Navigation principale">
          <a href="#" aria-label="Atelier Nara — retour en haut">
            <Logo />
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative text-sm font-medium text-stone transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-0 after:bg-gold after:transition-all hover:text-ink hover:after:w-full"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-dark min-h-[42px] px-5">
              <ShoppingBag className="h-4 w-4" aria-hidden />
              Commander
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-ink/5 lg:hidden"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>

        {/* Panneau mobile */}
        <div
          id="menu-mobile"
          className={`overflow-hidden transition-[max-height] duration-300 lg:hidden ${open ? "max-h-96" : "max-h-0"}`}
        >
          <ul className="container-site flex flex-col pb-4">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className="block border-t border-sand-300 py-4 font-display text-xl font-bold"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>
    </>
  );
}

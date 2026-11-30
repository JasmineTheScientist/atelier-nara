"use client";

import { useMemo, useRef, useState } from "react";
import { CATEGORIES, PRODUCTS, type CategoryId } from "@/lib/data";
import CategoryCard from "./CategoryCard";
import ProductCard from "./ProductCard";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

type Filter = CategoryId | "tout";

/**
 * Sections "Catégories" + "Produits", qui partagent le même filtre (simple useState).
 * - Clic sur une carte catégorie → filtre la grille et y fait défiler la page
 * - Les onglets au-dessus de la grille filtrent sans rechargement
 */
export default function Shop() {
  const [filter, setFilter] = useState<Filter>("tout");
  const productsRef = useRef<HTMLElement>(null);

  const products = useMemo(
    () => (filter === "tout" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)),
    [filter],
  );

  const countFor = (id: CategoryId) => PRODUCTS.filter((p) => p.category === id).length;

  const selectCategory = (id: CategoryId) => {
    setFilter((current) => (current === id ? "tout" : id));
    productsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const tabs: { id: Filter; label: string }[] = [{ id: "tout", label: "Tout" }, ...CATEGORIES];

  return (
    <>
      {/* ---------------- Catégories ---------------- */}
      <section id="categories" aria-labelledby="categories-titre" className="py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading
            id="categories-titre"
            eyebrow="Nos univers"
            title="Choisissez votre univers"
            intro="Quatre familles d'objets, une même exigence : des matières nobles et le geste juste."
          />
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {CATEGORIES.map((c, i) => (
              <Reveal as="li" key={c.id} delay={i * 70}>
                <CategoryCard
                  category={c}
                  count={countFor(c.id)}
                  active={filter === c.id}
                  onSelect={() => selectCategory(c.id)}
                />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- Produits ---------------- */}
      <section
        id="produits"
        ref={productsRef}
        aria-labelledby="produits-titre"
        className="scroll-mt-20 bg-sand-200/60 py-20 sm:py-28"
      >
        <div className="container-site">
          <SectionHeading
            id="produits-titre"
            eyebrow="La boutique"
            title="Nos pièces du moment"
            intro="Commandez en un clic sur WhatsApp. Paiement à la livraison."
            aside={
              <div
                role="group"
                aria-label="Filtrer les produits par catégorie"
                className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0"
              >
                {tabs.map((t) => {
                  const active = filter === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(t.id)}
                      className={`min-h-[44px] shrink-0 rounded-full border px-5 text-sm font-semibold transition-colors duration-300 ${
                        active
                          ? "border-ink bg-ink text-sand"
                          : "border-sand-300 bg-white text-stone hover:border-ink hover:text-ink"
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            }
          />

          {/* Annonce le nombre de résultats aux lecteurs d'écran */}
          <p className="sr-only" aria-live="polite">
            {products.length} produits affichés
          </p>

          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              // clé liée au filtre → l'apparition se rejoue à chaque changement
              <li key={`${filter}-${p.id}`} className="animate-fade-up">
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

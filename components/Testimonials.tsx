import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

/**
 * Avis clients : 3 cartes sur fond noir.
 * Grille simple (pas de carrousel) : tout est lisible d'un coup d'œil et sans JS.
 */
export default function Testimonials() {
  return (
    <section id="avis" aria-labelledby="avis-titre" className="bg-ink py-20 sm:py-28">
      <div className="container-site">
        <SectionHeading
          id="avis-titre"
          dark
          eyebrow="Avis clients"
          title="Ils en parlent mieux que nous"
          intro="Note moyenne de 4,9/5 sur plus de 600 commandes."
        />

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 80}>
              <figure className="flex h-full flex-col rounded-3xl border border-white/10 bg-ink-800 p-7 transition duration-500 hover:border-gold/40">
                <div className="flex items-center justify-between">
                  <span className="flex text-gold" role="img" aria-label={`${t.rating} étoiles sur 5`}>
                    {Array.from({ length: t.rating }).map((_, k) => (
                      <Star key={k} className="h-4 w-4 fill-current" aria-hidden />
                    ))}
                  </span>
                  <Quote className="h-8 w-8 text-gold/30" aria-hidden />
                </div>
                <blockquote className="mt-5 flex-1 text-base leading-relaxed text-sand">« {t.text} »</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  {/* Initiales plutôt qu'une photo : plus léger, pas de faux visage */}
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-gold font-display text-sm font-bold text-ink"
                    aria-hidden
                  >
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-sand">{t.name}</span>
                    <span className="block text-xs text-mist">
                      {t.city} · {t.product}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

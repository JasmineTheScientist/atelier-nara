import Image from "next/image";
import { SHOP } from "@/lib/constants";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const STATS = [
  { value: "12", label: "artisans partenaires" },
  { value: "600+", label: "commandes livrées" },
  { value: String(SHOP.foundedYear), label: "année de création" },
];

/** Notre histoire : texte court + photo */
export default function About() {
  return (
    <section id="histoire" aria-labelledby="histoire-titre" className="py-20 sm:py-28">
      <div className="container-site grid items-center gap-12 md:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand-200">
            <Image
              src="/images/atelier-tressage.jpg"
              alt="Une artisane tresse un panier dans l'atelier"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="absolute bottom-5 left-5 right-5 rounded-2xl bg-sand/95 p-4 text-sm leading-relaxed text-stone shadow-soft backdrop-blur sm:right-auto sm:max-w-xs">
            <span className="font-semibold text-ink">« Chaque objet porte la main de celle ou celui qui l&apos;a fait. »</span>
            <br />— Nara Diallo, fondatrice
          </p>
        </Reveal>

        <div>
          <SectionHeading id="histoire-titre" eyebrow="Notre histoire" title="Du geste de l'artisan à votre quotidien" />
          <Reveal delay={100}>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-stone">
              <p>
                Atelier Nara est né en {SHOP.foundedYear} d&apos;une envie simple : rendre accessibles les plus beaux
                savoir-faire d&apos;Afrique de l&apos;Ouest, sans intermédiaire inutile.
              </p>
              <p>
                Nous travaillons main dans la main avec des maroquiniers de Dakar, des vannières de Thiès et des
                teinturières de Bamako. Petites séries, juste rémunération, matières choisies pour durer.
              </p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-sand-300 pt-8">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl font-extrabold sm:text-4xl">{s.value}</dd>
                  <dd className="mt-1 text-sm text-stone">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

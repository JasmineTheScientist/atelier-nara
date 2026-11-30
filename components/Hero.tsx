import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { SHOP, whatsappLink } from "@/lib/constants";
import WhatsAppIcon from "./WhatsAppIcon";

/**
 * Hero en deux colonnes (texte / visuel) qui s'empilent sur mobile.
 * - Grande image `preload` = élément LCP préchargé → bon score Lighthouse
 * - Animation d'entrée en CSS pur, aucun JS
 */
export default function Hero() {
  return (
    <section className="overflow-hidden pb-16 pt-10 sm:pt-16 lg:pb-24">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        {/* Texte */}
        <div>
          <p className="eyebrow animate-fade-up">Fait main à Dakar · Depuis {SHOP.foundedYear}</p>

          <h1 className="mt-5 animate-fade-up font-display text-[2.75rem] font-extrabold leading-[0.98] tracking-tight [animation-delay:80ms] sm:text-6xl lg:text-[4.25rem]">
            L&apos;artisanat,
            <br />
            <span className="relative isolate inline-block">
              en toute simplicité.
              {/* soulignement doré décoratif */}
              <span className="absolute -bottom-1 left-0 -z-10 h-3 w-full bg-gold/40 sm:h-4" aria-hidden />
            </span>
          </h1>

          <p className="mt-7 max-w-md animate-fade-up text-lg leading-relaxed text-stone [animation-delay:160ms]">
            Sacs, bijoux, textiles et objets de maison façonnés par des artisans d&apos;Afrique de l&apos;Ouest.
            Des pièces durables, en petites séries.
          </p>

          <div className="mt-9 flex animate-fade-up flex-col gap-3 [animation-delay:240ms] sm:flex-row">
            <a href="#produits" className="btn-dark">
              Découvrir la collection
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <WhatsAppIcon className="h-4 w-4" />
              Commander sur WhatsApp
            </a>
          </div>

          {/* Preuve sociale discrète */}
          <div className="mt-10 flex animate-fade-up items-center gap-3 text-sm text-stone [animation-delay:320ms]">
            <span className="flex text-gold-dark" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </span>
            <span>
              <strong className="font-semibold text-ink">4,9/5</strong> · plus de 600 clientes et clients
            </span>
          </div>
        </div>

        {/* Visuel : grande image + vignette + badge */}
        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="relative ml-auto aspect-[4/5] w-full max-w-lg overflow-hidden rounded-[2rem] bg-sand-200">
            <Image
              src="/images/hero-sac.jpg"
              alt="Sac à main en cuir bleu avec fermoir doré"
              fill
              preload
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-6 left-0 hidden w-40 overflow-hidden rounded-2xl border-4 border-sand shadow-lift sm:block lg:-left-8 lg:w-48">
            <div className="relative aspect-square">
              <Image
                src="/images/creoles.jpg"
                alt="Créoles dorées martelées"
                fill
                sizes="192px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Badge rond doré sur noir */}
          <div className="absolute -top-4 right-4 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-ink text-center shadow-lift sm:right-8 sm:h-28 sm:w-28">
            <span className="font-display text-2xl font-extrabold text-gold sm:text-3xl">100%</span>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-mist">fait main</span>
          </div>
        </div>
      </div>
    </section>
  );
}

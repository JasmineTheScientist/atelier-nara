import { Truck, Gem, HandCoins, RefreshCcw, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";

type Item = { icon: LucideIcon; title: string; text: string };

/** Bandeau de réassurance — modifiez les 4 arguments ici */
const ITEMS: Item[] = [
  { icon: Truck, title: "Livraison 24–48 h", text: "Dakar et régions" },
  { icon: Gem, title: "Qualité artisanale", text: "Chaque pièce contrôlée" },
  { icon: HandCoins, title: "Paiement à la livraison", text: "Espèces, Wave ou Orange Money" },
  { icon: RefreshCcw, title: "Échange sous 7 jours", text: "Simple, par WhatsApp" },
];

export default function Reassurance() {
  return (
    <section aria-label="Nos engagements" className="border-y border-sand-300 bg-white/60">
      <ul className="container-site grid grid-cols-2 gap-x-4 gap-y-8 py-10 lg:grid-cols-4 lg:divide-x lg:divide-sand-300">
        {ITEMS.map(({ icon: Icon, title, text }, i) => (
          <Reveal as="li" key={title} delay={i * 60} className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:justify-center lg:px-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-gold">
              <Icon className="h-5 w-5" aria-hidden strokeWidth={1.75} />
            </span>
            <span>
              <span className="block text-sm font-bold">{title}</span>
              <span className="block text-sm text-stone">{text}</span>
            </span>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

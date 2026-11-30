import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  id?: string;
  dark?: boolean;
  /** élément optionnel aligné à droite (lien "voir tout", filtres…) */
  aside?: ReactNode;
};

/** En-tête de section réutilisable : sur-titre doré + titre gras + intro */
export default function SectionHeading({ eyebrow, title, intro, id, dark, aside }: Props) {
  return (
    <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className={`eyebrow ${dark ? "!text-gold" : ""}`}>{eyebrow}</p>
        <h2 id={id} className={`h-section mt-3 ${dark ? "text-sand" : ""}`}>
          {title}
        </h2>
        {intro && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? "text-mist" : "text-stone"}`}>{intro}</p>}
      </div>
      {aside}
    </Reveal>
  );
}

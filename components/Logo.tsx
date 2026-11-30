/** Logotype texte (aucune image à charger) — remplaçable par un <Image> du logo client */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex flex-col leading-none ${light ? "text-sand" : "text-ink"}`}>
      <span className={`text-[10px] font-semibold uppercase tracking-[0.35em] ${light ? "text-gold" : "text-gold-dark"}`}>
        Atelier
      </span>
      <span className="font-display text-2xl font-extrabold tracking-tight">NARA</span>
    </span>
  );
}

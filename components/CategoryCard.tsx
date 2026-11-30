import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/lib/data";

type Props = {
  category: Category;
  count: number;
  active: boolean;
  onSelect: () => void;
};

/**
 * Carte catégorie cliquable : filtre la grille produits et y fait défiler la page.
 * Le texte est posé sur un dégradé noir → contraste AA garanti, quelle que soit la photo.
 */
export default function CategoryCard({ category, count, active, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={`group relative block aspect-[3/4] w-full overflow-hidden rounded-3xl text-left ring-offset-4 ring-offset-sand transition duration-500 ${
        active ? "ring-2 ring-gold-dark" : ""
      }`}
    >
      <Image
        src={category.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 25vw, 50vw"
        className="object-cover transition duration-700 ease-out group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 sm:p-6">
        <span>
          <span className="block font-display text-xl font-extrabold text-sand sm:text-2xl">{category.label}</span>
          <span className="mt-1 block text-xs text-mist sm:text-sm">
            {category.description} · {count} pièces
          </span>
        </span>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand text-ink transition duration-300 group-hover:rotate-45 group-hover:bg-gold">
          <ArrowUpRight className="h-5 w-5" aria-hidden />
        </span>
      </span>
    </button>
  );
}

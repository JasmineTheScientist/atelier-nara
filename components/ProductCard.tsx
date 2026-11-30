import Image from "next/image";
import { productOrderLink } from "@/lib/constants";
import { CATEGORIES, formatPrice, type Product } from "@/lib/data";
import WhatsAppIcon from "./WhatsAppIcon";

/**
 * Carte produit.
 * Hover discret : image légèrement zoomée + carte qui s'élève avec une ombre.
 * Le bouton "Commander" ouvre WhatsApp avec un message propre au produit :
 * "Bonjour, je souhaite commander : Nom - Prix"
 */
export default function ProductCard({ product }: { product: Product }) {
  const price = formatPrice(product.price);
  const category = CATEGORIES.find((c) => c.id === product.category)?.label;

  return (
    <article className="group flex h-full flex-col rounded-3xl bg-white p-2.5 shadow-soft ring-1 ring-sand-300/70 transition duration-500 ease-out hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-sand-200">
        <Image
          src={product.image}
          alt={`${product.name} — ${product.detail}`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        />
        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
              product.badge === "Pièce unique" ? "bg-ink text-gold" : "bg-sand text-ink"
            }`}
          >
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-4 sm:px-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">{category}</p>
        <h3 className="mt-1 font-display text-base font-bold leading-snug sm:text-lg">{product.name}</h3>
        <p className="mt-0.5 text-sm text-stone">{product.detail}</p>
        <p className="mt-3 text-base font-bold tabular-nums">{price}</p>

        <a
          href={productOrderLink(product.name, price)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Commander ${product.name} (${price}) sur WhatsApp`}
          className="btn-dark mt-4 min-h-[44px] w-full px-3 text-[13px]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Commander
        </a>
      </div>
    </article>
  );
}

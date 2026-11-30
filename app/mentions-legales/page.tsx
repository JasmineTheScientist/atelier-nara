import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Mentions légales",
  robots: { index: false },
};

export default function MentionsLegales() {
  return (
    <main className="container-site max-w-3xl py-20">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-gold-dark hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Retour à la boutique
      </Link>
      <h1 className="h-section mt-8">Mentions légales</h1>
      <div className="mt-8 space-y-8 leading-relaxed text-stone">
        <section>
          <h2 className="font-display text-lg font-bold text-ink">Nature du projet</h2>
          <p>
            Atelier Nara est une boutique fictive créée à des fins de démonstration. Ce site est un prototype de
            portfolio : aucune entreprise réelle n&apos;est exploitée sous ce nom et aucune commande réelle n&apos;est
            traitée. Les coordonnées, produits, prix et avis présentés sont fictifs. Aucun NINEA ni numéro RCCM
            ne s&apos;applique à cette démonstration.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-bold text-ink">Hébergement</h2>
          <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.</p>
        </section>
        <section>
          <h2 className="font-display text-lg font-bold text-ink">Liens externes</h2>
          <p>
            Les boutons WhatsApp et les liens vers les réseaux sociaux ou les cartes sont illustratifs et peuvent
            ouvrir des services tiers. Aucune commande ni aucun paiement n&apos;est effectué sur ce site.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-bold text-ink">Données personnelles</h2>
          <p>
            Ce prototype ne comporte ni formulaire, ni compte client, ni outil de mesure d&apos;audience. Les services
            tiers ouverts depuis les liens du site sont soumis aux politiques de leurs fournisseurs.
          </p>
        </section>
      </div>
    </main>
  );
}

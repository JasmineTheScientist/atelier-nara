import { MapPin, Clock, Mail, Instagram, Facebook, ArrowUpRight } from "lucide-react";
import { MAPS_URL, SHOP, whatsappLink } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import WhatsAppIcon from "./WhatsAppIcon";

/**
 * Contact : grand bloc d'appel WhatsApp + coordonnées + réseaux sociaux.
 * Aucun formulaire (site statique) : WhatsApp est le canal de contact principal.
 */
export default function Contact() {
  const socials = [
    { href: SHOP.socials.instagram, label: "Instagram", Icon: Instagram },
    { href: SHOP.socials.facebook, label: "Facebook", Icon: Facebook },
  ];

  return (
    <section id="contact" aria-labelledby="contact-titre" className="py-20 sm:py-28">
      <div className="container-site">
        <SectionHeading id="contact-titre" eyebrow="Contact" title="Une question ? Écrivez-nous." />

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          {/* Bloc WhatsApp */}
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-ink p-8 sm:p-12">
            {/* cercle doré décoratif */}
            <span className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-gold/25" aria-hidden />
            <span className="absolute -right-4 -top-4 h-32 w-32 rounded-full border border-gold/25" aria-hidden />

            <p className="eyebrow !text-gold">Réponse en moins d&apos;une heure</p>
            <p className="mt-4 max-w-md font-display text-3xl font-extrabold leading-tight text-sand sm:text-4xl">
              Conseil, taille, disponibilité, commande sur-mesure.
            </p>
            <p className="mt-4 max-w-md text-mist">
              Envoyez-nous un message : nous vous répondons du mardi au samedi, et nous livrons dans tout le Sénégal.
            </p>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-8">
              <WhatsAppIcon className="h-5 w-5" />
              Discuter sur WhatsApp
            </a>
          </Reveal>

          {/* Coordonnées */}
          <Reveal delay={100} className="flex flex-col justify-between gap-8 rounded-[2rem] bg-white p-8 shadow-soft ring-1 ring-sand-300/70 sm:p-10">
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden />
                <div>
                  <address className="not-italic leading-relaxed">
                    <span className="font-bold">La boutique</span>
                    <br />
                    {SHOP.address.street}
                    <br />
                    {SHOP.address.city}, {SHOP.address.country}
                  </address>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline"
                  >
                    Voir sur la carte <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden />
                <span>{SHOP.openingHours}</span>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden />
                <a href={`mailto:${SHOP.email}`} className="underline-offset-4 hover:underline">
                  {SHOP.email}
                </a>
              </li>
            </ul>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone">Suivez-nous</p>
              <ul className="mt-3 flex gap-3">
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-sand-300 transition hover:border-ink hover:bg-ink hover:text-sand"
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

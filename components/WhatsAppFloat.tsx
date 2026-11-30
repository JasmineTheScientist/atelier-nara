import { whatsappLink } from "@/lib/constants";
import WhatsAppIcon from "./WhatsAppIcon";

/**
 * Bouton WhatsApp flottant, fixé en bas à droite, sur mobile uniquement
 * (sur desktop, le bouton "Commander" de la navbar suffit).
 * Tient compte de la "safe area" des iPhone.
 */
export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Commander sur WhatsApp"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#13804A] text-white shadow-lift ring-4 ring-sand/80 transition hover:scale-105 hover:bg-[#0F6B3D] active:scale-95 md:hidden"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}

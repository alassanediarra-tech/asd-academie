"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Mail, MessageCircle, Phone, School, X } from "lucide-react";
import {
  contact,
  lienWhatsApp,
  messageEcole,
  messageParticulier,
} from "@/lib/site";

const choix = [
  {
    href: lienWhatsApp(messageParticulier),
    icone: MessageCircle,
    titre: "WhatsApp, pour une formation",
    externe: true,
  },
  {
    href: lienWhatsApp(messageEcole),
    icone: School,
    titre: "WhatsApp, pour une école",
    externe: true,
  },
  { href: contact.telephoneLien, icone: Phone, titre: "Appeler" },
  { href: `mailto:${contact.email}`, icone: Mail, titre: "Envoyer un email" },
];

export default function ContactFlottant() {
  const [ouvert, setOuvert] = useState(false);
  const zone = useRef<HTMLDivElement>(null);
  const bouton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!ouvert) return;
    const auClic = (e: PointerEvent) => {
      if (!zone.current?.contains(e.target as Node)) setOuvert(false);
    };
    const auClavier = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOuvert(false);
        bouton.current?.focus();
      }
    };
    document.addEventListener("pointerdown", auClic);
    document.addEventListener("keydown", auClavier);
    return () => {
      document.removeEventListener("pointerdown", auClic);
      document.removeEventListener("keydown", auClavier);
    };
  }, [ouvert]);

  // Inutile dans l'espace d'administration.
  if (pathname.startsWith("/admin") || pathname.startsWith("/login")) {
    return null;
  }

  return (
    // bottom-20 : laisse la place au badge Netlify, affiché en bas à droite.
    <div ref={zone} className="fixed bottom-20 right-4 z-40 md:right-6">
      {ouvert && (
        <ul
          id="menu-contact"
          className="apparait absolute bottom-full right-0 mb-3 w-72 overflow-hidden rounded-2xl border bg-white py-2 shadow-xl"
        >
          {choix.map(({ href, icone: Icone, titre, externe }) => (
            <li key={titre}>
              <a
                href={href}
                target={externe ? "_blank" : undefined}
                rel={externe ? "noopener noreferrer" : undefined}
                onClick={() => setOuvert(false)}
                className="flex items-center gap-3 px-5 py-3 text-nuit-900 hover:bg-soleil-50"
              >
                <Icone className="h-5 w-5 text-soleil-600" aria-hidden="true" />
                {titre}
              </a>
            </li>
          ))}
        </ul>
      )}
      <button
        ref={bouton}
        type="button"
        onClick={() => setOuvert(!ouvert)}
        aria-expanded={ouvert}
        aria-controls="menu-contact"
        aria-label={ouvert ? "Fermer le menu de contact" : "Nous contacter"}
        className="ml-auto flex h-14 items-center gap-2 rounded-full bg-soleil-500 px-4 font-semibold text-nuit-900 shadow-lg transition-colors hover:bg-soleil-400"
      >
        {ouvert ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        )}
        <span className="hidden md:inline">
          {ouvert ? "Fermer" : "Nous contacter"}
        </span>
      </button>
    </div>
  );
}

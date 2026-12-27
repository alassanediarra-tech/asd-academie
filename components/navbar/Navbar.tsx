"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "@/components/logo/Logo";
import { liensMenu } from "@/lib/site";

export default function Navbar() {
  const [ouvert, setOuvert] = useState(false);
  const pathname = usePathname();
  const fermer = () => setOuvert(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-nuit-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link
          href="/"
          onClick={fermer}
          aria-label="ASD Académie, accueil"
        >
          <Logo />
        </Link>

        {/* Menu ordinateur */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-8">
          {liensMenu.map((lien) => (
            <li key={lien.href}>
              <Link
                href={lien.href}
                aria-current={pathname === lien.href ? "page" : undefined}
                className="hover:text-soleil-400 transition-colors aria-[current=page]:text-soleil-400"
              >
                {lien.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/inscription"
              className="bg-soleil-500 font-semibold text-nuit-900 px-5 py-2.5 rounded-lg hover:bg-soleil-400 transition-colors"
            >
              Inscription
            </Link>
          </li>
        </ul>

        {/* Bouton du menu téléphone */}
        <button
          type="button"
          onClick={() => setOuvert(!ouvert)}
          aria-expanded={ouvert}
          aria-controls="menu-mobile"
          aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
          className="md:hidden -mr-2 p-2"
        >
          {ouvert ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Menu téléphone */}
      {ouvert && (
        <ul
          id="menu-mobile"
          className="md:hidden border-t border-white/10 px-6 py-4 space-y-1 text-lg"
        >
          {liensMenu.map((lien) => (
            <li key={lien.href}>
              <Link
                href={lien.href}
                onClick={fermer}
                aria-current={pathname === lien.href ? "page" : undefined}
                className="block py-3 aria-[current=page]:text-soleil-400 aria-[current=page]:font-semibold"
              >
                {lien.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link
              href="/inscription"
              onClick={fermer}
              className="block bg-soleil-500 font-semibold text-nuit-900 text-center px-5 py-3 rounded-lg"
            >
              Inscription
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}

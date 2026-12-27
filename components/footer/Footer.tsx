import Link from "next/link";
import Logo from "@/components/logo/Logo";
import { contact, liensMenu, lienWhatsApp, messageParticulier } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-nuit-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        <div>
          <Logo />
          <p className="mt-3">Savoir pratiquer, innover et réussir.</p>
        </div>

        <div>
          <h3 className="font-semibold mb-3 text-white">Liens rapides</h3>
          <ul className="space-y-2">
            {liensMenu.map((lien) => (
              <li key={lien.href}>
                <Link href={lien.href} className="hover:text-soleil-400">
                  {lien.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3 text-white">Contact</h3>
          <ul className="space-y-2">
            <li>
              <a
                href={lienWhatsApp(messageParticulier)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-soleil-400"
              >
                WhatsApp : {contact.telephone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="hover:text-soleil-400">
                {contact.email}
              </a>
            </li>
            <li>Dakar, Sénégal</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 pt-5 pb-24 text-center text-sm md:pb-5">
        <p>
          © 2026 ASD Académie, enseigne formation d’
          <a href={contact.siteAgence} className="underline">
            ASD Lasli-Tech
          </a>{" "}
          SUARL
        </p>
        <p className="mt-1">
          RCCM : SN DKR 2026 B 43959 · NINEA : 013597408
        </p>
      </div>
    </footer>
  );
}

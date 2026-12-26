import Link from "next/link";
import { contact, liensMenu, lienWhatsApp, messageParticulier } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t mt-16">
      <div className="max-w-7xl mx-auto p-8 grid md:grid-cols-3 gap-8">
        <div>
          <h2 className="font-bold text-xl">ASD Académie</h2>
          <p className="mt-3">Savoir pratiquer, innover et réussir.</p>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Liens rapides</h3>
          <ul className="space-y-2">
            {liensMenu.map((lien) => (
              <li key={lien.href}>
                <Link href={lien.href} className="hover:text-blue-600">
                  {lien.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <ul className="space-y-2">
            <li>
              <a
                href={lienWhatsApp(messageParticulier)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600"
              >
                WhatsApp : {contact.telephone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="hover:text-blue-600">
                {contact.email}
              </a>
            </li>
            <li>Dakar, Sénégal</li>
          </ul>
        </div>
      </div>

      <div className="border-t px-6 py-4 text-center text-sm text-slate-600">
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

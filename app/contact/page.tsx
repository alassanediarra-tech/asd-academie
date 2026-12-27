import type { Metadata } from "next";
import Link from "next/link";
import EnTetePage from "@/components/EnTetePage";
import {
  contact,
  lienWhatsApp,
  messageEcole,
  messageParticulier,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez ASD Académie à Dakar par WhatsApp, téléphone ou email.",
};

export default function ContactPage() {
  return (
    <>
      <EnTetePage titre="Contact">Le plus simple est de nous écrire sur WhatsApp.</EnTetePage>
    <div className="max-w-7xl mx-auto px-6 pb-16 pt-12 md:pb-24">
      <div className="grid md:grid-cols-2 gap-6">
        <section className="rounded-2xl bg-brume p-6 md:p-8">
          <h2 className="text-2xl font-semibold">Vous êtes un particulier</h2>
          <p className="mt-3 text-slate-600">
            Posez votre question ou remplissez directement le{" "}
            <Link href="/inscription" className="lien">
              formulaire d’inscription
            </Link>
            .
          </p>
          <a
            href={lienWhatsApp(messageParticulier)}
            target="_blank"
            rel="noopener noreferrer"
            className="block sm:inline-block text-center mt-6 bouton-principal"
          >
            Écrire sur WhatsApp
          </a>
        </section>

        <section className="rounded-2xl bg-brume p-6 md:p-8">
          <h2 className="text-2xl font-semibold">
            Vous représentez une école
          </h2>
          <p className="mt-3 text-slate-600">
            Parlez-nous de vos filières et du nombre d’étudiants concernés : nous
            préparons une proposition avec vous.
          </p>
          <a
            href={lienWhatsApp(messageEcole)}
            target="_blank"
            rel="noopener noreferrer"
            className="block sm:inline-block text-center mt-6 bouton-contour"
          >
            Parler de votre établissement
          </a>
        </section>
      </div>

      <dl className="grid sm:grid-cols-3 gap-6 mt-12">
        <div>
          <dt className="font-semibold">Téléphone et WhatsApp</dt>
          <dd className="mt-1">
            <a href={contact.telephoneLien} className="lien">
              {contact.telephone}
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-semibold">Email</dt>
          <dd className="mt-1">
            <a href={`mailto:${contact.email}`} className="lien">
              {contact.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-semibold">Lieu</dt>
          <dd className="mt-1 text-slate-600">
            Dakar, Sénégal (adresse communiquée à l’inscription)
          </dd>
        </div>
      </dl>
    </div>
    </>
  );
}

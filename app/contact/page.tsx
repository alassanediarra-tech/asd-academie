import type { Metadata } from "next";
import Link from "next/link";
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
    <div className="max-w-5xl mx-auto px-6 py-12 md:py-16">
      <h1 className="text-4xl lg:text-5xl font-bold text-slate-900">Contact</h1>
      <p className="mt-6 text-lg text-slate-600">
        Le plus simple est de nous écrire sur WhatsApp.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mt-10">
        <section className="bg-white border rounded-2xl p-6 md:p-8">
          <h2 className="text-2xl font-semibold">Vous êtes un particulier</h2>
          <p className="mt-3 text-slate-600">
            Posez votre question ou remplissez directement le{" "}
            <Link href="/inscription" className="text-blue-600 underline">
              formulaire d’inscription
            </Link>
            .
          </p>
          <a
            href={lienWhatsApp(messageParticulier)}
            target="_blank"
            rel="noopener noreferrer"
            className="block sm:inline-block text-center mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Écrire sur WhatsApp
          </a>
        </section>

        <section className="bg-white border rounded-2xl p-6 md:p-8">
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
            className="block sm:inline-block text-center mt-6 bg-slate-900 text-white px-6 py-3 rounded-lg hover:bg-slate-700 transition-colors"
          >
            Parler de votre établissement
          </a>
        </section>
      </div>

      <dl className="grid sm:grid-cols-3 gap-6 mt-12">
        <div>
          <dt className="font-semibold">Téléphone et WhatsApp</dt>
          <dd className="mt-1">
            <a href={contact.telephoneLien} className="text-blue-600">
              {contact.telephone}
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-semibold">Email</dt>
          <dd className="mt-1">
            <a href={`mailto:${contact.email}`} className="text-blue-600">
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
  );
}

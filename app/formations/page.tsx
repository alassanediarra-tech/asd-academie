import type { Metadata } from "next";
import Link from "next/link";
import { contact, lienWhatsApp, messageEcole, modules, parcours } from "@/lib/site";

export const metadata: Metadata = {
  title: "Formations",
  description:
    "Modules de 12 heures pour particuliers et parcours de 8 semaines pour écoles : bureautique, IA, création de site web, réseau informatique.",
};

export default function FormationsPage() {
  const disponibles = parcours.filter((p) => p.disponible);
  const enPreparation = parcours.filter((p) => !p.disponible);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
      <h1 className="text-4xl lg:text-5xl font-bold text-slate-900">
        Nos formations
      </h1>
      <p className="mt-6 text-lg text-slate-600 max-w-3xl">
        Des modules courts pour les particuliers, et des parcours de 8 semaines
        pour les écoles partenaires.
      </p>

      <section id="particuliers" className="mt-14 scroll-mt-24">
        <h2 className="text-3xl font-bold">Pour les particuliers</h2>
        <p className="mt-4 text-slate-600 max-w-3xl">
          Chaque module dure 12 heures, réparties selon vos disponibilités, en
          individuel ou en petit groupe de 3 à 5 personnes. Les cours ont lieu à
          Dakar (adresse communiquée à l’inscription) ou en ligne.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {modules.map((module) => (
            <article key={module.nom} className="bg-white border rounded-2xl p-6 md:p-8">
              <h3 className="text-2xl font-semibold">
                <span aria-hidden="true">{module.icone}</span> {module.nom}
              </h3>
              <p className="mt-3 text-slate-600">{module.resume}</p>
              <ul className="mt-4 space-y-2 list-disc pl-5">
                {module.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {module.prerequis && (
                <p className="mt-4 text-sm text-slate-600">{module.prerequis}</p>
              )}
            </article>
          ))}
        </div>

        <p className="mt-8 text-slate-600">
          Tarif sur devis, après un premier échange sans engagement.
        </p>
        <Link
          href="/inscription"
          className="inline-block mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          S’inscrire à un module
        </Link>
      </section>

      <section id="ecoles" className="mt-20 scroll-mt-24">
        <h2 className="text-3xl font-bold">Pour les écoles partenaires</h2>
        <p className="mt-4 text-slate-600 max-w-3xl">
          Des sessions de 8 semaines pour vos étudiants. Le programme est
          pratique, adapté au niveau du groupe et construit avec votre
          établissement.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {disponibles.map((p) => (
            <article key={p.nom} className="bg-white border rounded-2xl p-6">
              <h3 className="text-xl font-semibold">{p.nom}</h3>
              <p className="mt-3 text-slate-600">{p.resume}</p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-slate-600">
          <strong className="text-slate-900">Sur mesure :</strong> le parcours
          d’intelligence artificielle peut être adapté à la filière de vos
          étudiants.
        </p>
        <p className="mt-4 text-slate-600">
          <strong className="text-slate-900">En préparation :</strong>{" "}
          {enPreparation.map((p) => p.nom).join(", ")}.
        </p>
        <p className="mt-4 text-slate-600">Tarif sur devis.</p>
        <a
          href={lienWhatsApp(messageEcole)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 bg-slate-900 text-white px-6 py-3 rounded-lg hover:bg-slate-700 transition-colors"
        >
          Parler de votre établissement
        </a>

        <p className="mt-8 text-slate-600 max-w-3xl">
          Vous cherchez plutôt un site web ou une meilleure présence en ligne
          pour votre établissement ? C’est le métier de notre agence,{" "}
          <a href={contact.siteAgence} className="text-blue-600 underline">
            ASD Lasli-Tech
          </a>
          .
        </p>
      </section>
    </div>
  );
}

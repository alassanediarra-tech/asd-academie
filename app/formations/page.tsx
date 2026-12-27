import type { Metadata } from "next";
import Link from "next/link";
import EnTetePage from "@/components/EnTetePage";
import IconeModule from "@/components/IconeModule";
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
    <>
      <EnTetePage titre="Nos formations">
        Des modules courts pour les particuliers, et des parcours de 8 semaines
        pour les écoles partenaires.
      </EnTetePage>
      <div className="max-w-7xl mx-auto px-6 pb-16 md:pb-24">
      <section id="particuliers" className="mt-14 scroll-mt-24">
        <h2 className="text-3xl font-bold">Pour les particuliers</h2>
        <p className="mt-4 text-slate-600 max-w-3xl">
          Chaque module dure 12 heures, réparties selon vos disponibilités, en
          individuel ou en petit groupe de 3 à 5 personnes. Les cours ont lieu à
          Dakar (adresse communiquée à l’inscription) ou en ligne.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {modules.map((module) => (
            <article key={module.nom} className="flex flex-col items-start rounded-2xl bg-brume p-6 md:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-soleil-500 text-nuit-900">
                <IconeModule nom={module.icone} />
              </span>
              <h3 className="mt-5 text-2xl font-bold">{module.nom}</h3>
              <p className="mt-3 text-slate-600">{module.resume}</p>
              <ul className="mt-4 space-y-2 list-disc pl-5 marker:text-soleil-600">
                {module.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {module.prerequis && (
                <p className="mt-4 text-sm text-slate-600">{module.prerequis}</p>
              )}
              <Link href={`/inscription?module=${module.slug}`} className="lien mt-auto pt-6">
                M’inscrire à ce module
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-8 text-slate-600">
          Tarif sur devis, après un premier échange sans engagement.
        </p>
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
          <strong className="text-nuit-900">Sur mesure :</strong> le parcours
          d’intelligence artificielle peut être adapté à la filière de vos
          étudiants.
        </p>
        <p className="mt-4 text-slate-600">
          <strong className="text-nuit-900">En préparation :</strong>{" "}
          {enPreparation.map((p) => p.nom).join(", ")}.
        </p>
        <p className="mt-4 text-slate-600">Tarif sur devis.</p>
        <a
          href={lienWhatsApp(messageEcole)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 bouton-principal"
        >
          Parler de votre établissement
        </a>

        <p className="mt-8 text-slate-600 max-w-3xl">
          Vous cherchez plutôt un site web ou une meilleure présence en ligne
          pour votre établissement ? C’est le métier de notre agence,{" "}
          <a href={contact.siteAgence} className="lien">
            ASD Lasli-Tech
          </a>
          .
        </p>
      </section>
      </div>
    </>
  );
}

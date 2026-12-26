import Link from "next/link";
import { modules } from "@/lib/site";

const reperes = [
  { valeur: "12 h", texte: "par module, pour les particuliers" },
  { valeur: "3 à 5", texte: "personnes par groupe, ou en individuel" },
  { valeur: "8", texte: "semaines par parcours, en école partenaire" },
  { valeur: "2", texte: "formats au choix : à Dakar ou en ligne" },
];

const raisons = [
  {
    titre: "De la pratique",
    texte:
      "Vous apprenez en faisant, sur des exemples proches de vos études ou de votre travail.",
  },
  {
    titre: "Un vrai suivi",
    texte:
      "En individuel ou en petit groupe, le formateur avance à votre rythme et répond à vos questions.",
  },
  {
    titre: "Un point de départ clair",
    texte:
      "Un premier échange sans engagement permet de préciser votre besoin et votre niveau.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-blue-600 font-semibold uppercase tracking-wider text-sm md:text-base">
              Académie des Compétences Numériques et de l’IA
            </p>

            <h1 className="text-4xl lg:text-5xl font-bold mt-6 leading-tight text-slate-900">
              Développez vos compétences numériques et maîtrisez l’Intelligence
              Artificielle.
            </h1>

            <p className="mt-6 text-lg md:text-xl text-slate-600 leading-8 md:leading-9">
              ASD Académie forme les étudiants, les professionnels et les
              entrepreneurs à la bureautique, au numérique et à l’intelligence
              artificielle, à Dakar et en ligne.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-10 text-center">
              <Link
                href="/formations"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Découvrir nos formations
              </Link>
              <Link
                href="/inscription"
                className="border border-slate-300 px-6 py-3 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors"
              >
                S’inscrire
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex justify-center">
            <div className="w-[400px] h-[400px] rounded-3xl bg-blue-100 flex items-center justify-center shadow-xl p-8 text-center">
              <div>
                <div className="text-7xl mb-4">🤖</div>
                <p className="text-2xl font-bold">Intelligence Artificielle</p>
                <p className="mt-4 text-slate-600">
                  Apprenez à utiliser l’IA avec méthode, dans vos études et
                  votre travail.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Nos modules pour particuliers
        </h2>
        <p className="mt-4 text-slate-600 text-center">
          Quatre modules de 12 heures, réparties selon vos disponibilités.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {modules.map((module) => (
            <div key={module.nom} className="bg-white border rounded-2xl p-6">
              <div className="text-3xl">{module.icone}</div>
              <h3 className="text-xl font-semibold mt-4">{module.nom}</h3>
              <p className="mt-3 text-slate-600">{module.resume}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Pourquoi choisir ASD Académie ?
        </h2>
        <div className="grid md:grid-cols-3 gap-8 mt-10">
          {raisons.map((raison) => (
            <div key={raison.titre}>
              <h3 className="text-xl font-semibold">{raison.titre}</h3>
              <p className="mt-3 text-slate-600">{raison.texte}</p>
            </div>
          ))}
        </div>

        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 border-t pt-10">
          {reperes.map((repere) => (
            <div key={repere.texte} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-slate-600">{repere.texte}</dt>
              <dd className="text-3xl font-bold text-blue-600">
                {repere.valeur}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="rounded-3xl bg-slate-900 text-white p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold">
            Vous dirigez un établissement ?
          </h2>
          <p className="mt-4 text-slate-300 max-w-2xl">
            Nous proposons aussi des parcours de 8 semaines pour vos étudiants,
            adaptés au niveau du groupe et construits avec vous.
          </p>
          <Link
            href="/formations#ecoles"
            className="inline-block mt-6 bg-white text-slate-900 px-6 py-3 rounded-lg hover:bg-blue-100 transition-colors"
          >
            Voir les parcours pour écoles
          </Link>
        </div>
      </section>
    </>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, RotateCcw } from "lucide-react";
import IconeModule from "@/components/IconeModule";
import { lienWhatsApp, modules } from "@/lib/site";

const questions = [
  {
    titre: "Que voulez-vous savoir faire en premier ?",
    options: [
      { valeur: "bureautique", texte: "Travailler vite et bien sur Word, Excel et PowerPoint" },
      { valeur: "ia", texte: "Utiliser l’IA pour mes études ou mon travail" },
      { valeur: "site", texte: "Créer un site web pour un projet ou une activité" },
      { valeur: "reseau", texte: "Comprendre et installer un petit réseau" },
    ],
  },
  {
    titre: "Où en êtes-vous avec l’ordinateur ?",
    options: [
      { valeur: "je débute", texte: "Je débute, ou presque" },
      { valeur: "je me débrouille", texte: "Je me débrouille au quotidien" },
      { valeur: "je suis à l’aise", texte: "Je suis à l’aise" },
    ],
  },
  {
    titre: "Comment préférez-vous apprendre ?",
    options: [
      { valeur: "en individuel, à Dakar", texte: "Seul avec le formateur, à Dakar" },
      { valeur: "en petit groupe, à Dakar", texte: "En petit groupe, à Dakar" },
      { valeur: "en ligne", texte: "En ligne" },
    ],
  },
];

// Trois questions pour orienter vers un module. Rien n'est envoyé à un serveur.
export default function Orientation() {
  const [reponses, setReponses] = useState<string[]>([]);
  const titre = useRef<HTMLHeadingElement>(null);
  const commence = useRef(false);

  // Le lecteur d'écran et le clavier suivent la question affichée.
  useEffect(() => {
    if (commence.current) titre.current?.focus({ preventScroll: true });
  }, [reponses]);

  const repondre = (valeur: string) => {
    commence.current = true;
    setReponses([...reponses, valeur]);
  };

  const etape = reponses.length;
  const question = questions[etape];
  const [besoin, niveau, format] = reponses;

  const reseauTropTot = besoin === "reseau" && niveau === "je débute";
  const choisi =
    modules.find((m) => m.icone === (reseauTropTot ? "bureautique" : besoin)) ??
    modules[0];

  const conseil = reseauTropTot
    ? "Commencez par la bureautique : vous serez plus à l’aise pour suivre ensuite l’initiation au réseau."
    : choisi.resume;

  const resume = `Je suis intéressé(e) par le module « ${choisi.nom} ». Mon niveau : ${niveau}. Je préfère apprendre ${format}.`;

  return (
    <div className="rounded-2xl bg-white p-6 text-nuit-900 md:p-10">
      <div className="flex gap-2" aria-hidden="true">
        {questions.map((q, i) => (
          <span
            key={q.titre}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
              i < etape ? "bg-soleil-500" : "bg-slate-200"
            }`}
          />
        ))}
      </div>

      {question ? (
        <div key={etape} className="apparait mt-6">
          <p className="text-slate-500">
            Question {etape + 1} sur {questions.length}
          </p>
          <h3 ref={titre} tabIndex={-1} className="mt-1 text-2xl font-bold outline-none">
            {question.titre}
          </h3>
          <div className="mt-6 grid gap-3">
            {question.options.map((option) => (
              <button
                key={option.valeur}
                type="button"
                onClick={() => repondre(option.valeur)}
                className="rounded-xl border border-slate-300 px-5 py-4 text-left font-medium transition-colors hover:border-soleil-500 hover:bg-soleil-50"
              >
                {option.texte}
              </button>
            ))}
          </div>
          {etape > 0 && (
            <button
              type="button"
              onClick={() => setReponses(reponses.slice(0, -1))}
              className="mt-5 inline-flex items-center gap-2 py-2 text-slate-600 hover:text-nuit-900"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Question précédente
            </button>
          )}
        </div>
      ) : (
        <div className="apparait mt-6">
          <span className="grid h-14 w-14 place-items-center rounded-xl bg-soleil-500">
            <IconeModule nom={choisi.icone} className="h-7 w-7" />
          </span>
          <p className="mt-5 text-slate-500">Le module qui vous correspond</p>
          <h3 ref={titre} tabIndex={-1} className="mt-1 text-3xl font-bold outline-none">
            {choisi.nom}
          </h3>
          <p className="mt-3 text-lg text-slate-600">{conseil}</p>
          <div className="mt-7 flex flex-col gap-3 text-center sm:flex-row">
            <Link
              href={`/inscription?module=${choisi.slug}&message=${encodeURIComponent(
                `Mon niveau : ${niveau}. Je préfère apprendre ${format}.`
              )}`}
              className="bouton-principal"
            >
              M’inscrire à ce module
            </Link>
            <a
              href={lienWhatsApp(`Bonjour, ${resume.charAt(0).toLowerCase()}${resume.slice(1)}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="bouton-contour"
            >
              En parler sur WhatsApp
            </a>
          </div>
          <button
            type="button"
            onClick={() => setReponses([])}
            className="mt-5 inline-flex items-center gap-2 py-2 text-slate-600 hover:text-nuit-900"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Recommencer
          </button>
        </div>
      )}
    </div>
  );
}

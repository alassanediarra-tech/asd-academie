import type { Metadata } from "next";
import { lienWhatsApp, messageParticulier } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Durée, lieu, niveau, tarif : les réponses aux questions fréquentes sur les formations d’ASD Académie.",
};

const questions = [
  {
    q: "À qui s’adressent les formations ?",
    r: "Aux étudiants, aux professionnels, aux entrepreneurs et à toute personne qui veut progresser en numérique. Les écoles peuvent aussi nous confier un parcours pour leurs étudiants.",
  },
  {
    q: "Faut-il déjà savoir utiliser un ordinateur ?",
    r: "Non pour la Bureautique professionnelle, qui convient aux débutants. Pour l’Initiation au réseau informatique, il est conseillé de suivre d’abord la Bureautique ou d’avoir un niveau équivalent. Pour les autres modules, nous faisons le point sur votre niveau lors du premier échange.",
  },
  {
    q: "Combien de temps dure une formation ?",
    r: "Un module pour particulier dure 12 heures, réparties selon vos disponibilités. Un parcours en école partenaire dure 8 semaines.",
  },
  {
    q: "Où ont lieu les cours ?",
    r: "À Dakar ou en ligne, selon ce qui vous convient. L’adresse vous est communiquée à l’inscription. Pour les écoles partenaires, l’organisation est définie avec l’établissement.",
  },
  {
    q: "Les cours sont-ils individuels ou en groupe ?",
    r: "Les deux sont possibles : en individuel, ou en petit groupe de 3 à 5 personnes.",
  },
  {
    q: "Peut-on suivre plusieurs modules ?",
    r: "Oui, vous pouvez les suivre l’un après l’autre. Dites-le-nous dès le premier échange pour organiser la suite.",
  },
  {
    q: "Quel est le tarif ?",
    r: "Le tarif est établi sur devis, selon le module et le format choisis. Le premier échange est sans engagement.",
  },
  {
    q: "Que se passe-t-il après l’envoi du formulaire ?",
    r: "Nous vous contactons pour préciser votre besoin, votre niveau et vos disponibilités. L’envoi du formulaire ne vous engage pas.",
  },
];

export default function FaqPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12 md:py-16">
      <h1 className="text-4xl lg:text-5xl font-bold text-slate-900">
        Questions fréquentes
      </h1>

      <div className="mt-10 border-t">
        {questions.map(({ q, r }) => (
          <details key={q} className="group border-b">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {q}
              <span
                aria-hidden="true"
                className="text-2xl text-blue-600 transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="pb-6 text-slate-600 leading-7">{r}</p>
          </details>
        ))}
      </div>

      <p className="mt-10 text-slate-600">
        Vous avez une autre question ?{" "}
        <a
          href={lienWhatsApp(messageParticulier)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          Écrivez-nous sur WhatsApp
        </a>
        .
      </p>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "ASD Académie, l’enseigne formation d’ASD Lasli-Tech à Dakar, fondée par Alassane Diarra.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12 md:py-16 text-lg text-slate-700 leading-8">
      <h1 className="text-4xl lg:text-5xl font-bold text-slate-900">
        À propos
      </h1>
      <p className="mt-6">
        ASD Académie, l’Académie des Compétences Numériques et de l’IA, est
        l’enseigne formation d’
        <a href={contact.siteAgence} className="text-blue-600 underline">
          ASD Lasli-Tech
        </a>
        , une société basée à Dakar qui propose des solutions informatiques et
        d’IA aux écoles et aux PME.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 mt-12">
        Notre objectif
      </h2>
      <p className="mt-4">
        Rendre le numérique et l’intelligence artificielle accessibles aux
        étudiants, aux professionnels et aux entrepreneurs, avec des formations
        utiles dans les études comme au travail.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 mt-12">
        Notre façon d’enseigner
      </h2>
      <p className="mt-4">
        Les séances sont centrées sur la pratique. Nous partons de votre niveau
        réel, nous travaillons sur des exemples concrets et nous restons en
        individuel ou en petit groupe. Pour l’IA, nous insistons aussi sur les
        bons réflexes : vérifier les réponses et protéger ses données.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 mt-12">Le fondateur</h2>
      <p className="mt-4">
        Alassane Diarra a travaillé trois ans dans l’enseignement privé
        sénégalais, comme assistant pédagogique et responsable informatique. Il
        a créé ASD Lasli-Tech et anime les formations d’ASD Académie.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 mt-12 text-base text-center">
        <Link
          href="/formations"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Voir les formations
        </Link>
        <Link
          href="/contact"
          className="border border-slate-300 px-6 py-3 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors"
        >
          Nous contacter
        </Link>
      </div>
    </div>
  );
}

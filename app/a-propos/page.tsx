import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EnTetePage from "@/components/EnTetePage";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "ASD Académie, l’enseigne formation d’ASD Lasli-Tech à Dakar, fondée par Alassane Diarra.",
};

export default function AboutPage() {
  return (
    <>
      <EnTetePage titre="À propos">
        ASD Académie, l’Académie des Compétences Numériques et de l’IA, est
        l’enseigne formation d’ASD Lasli-Tech.
      </EnTetePage>
    <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-16 pt-12 md:pb-24 lg:grid-cols-[1fr_22rem] lg:gap-20">
      <figure className="lg:order-2">
        <Image
          src="/alassane-diarra.jpg"
          alt="Alassane Diarra, fondateur d’ASD Académie, à son bureau"
          width={800}
          height={1000}
          sizes="(min-width: 1024px) 22rem, 100vw"
          className="w-full max-w-sm rounded-2xl"
        />
        <figcaption className="mt-3 text-slate-600">
          Alassane Diarra, fondateur et formateur
        </figcaption>
      </figure>
      <div className="max-w-2xl text-lg leading-8 text-slate-700">
      <h2 className="text-2xl font-bold text-nuit-900 ">
        Notre objectif
      </h2>
      <p className="mt-4">
        Rendre le numérique et l’intelligence artificielle accessibles aux
        étudiants, aux professionnels et aux entrepreneurs, avec des formations
        utiles dans les études comme au travail.
      </p>

      <h2 className="text-2xl font-bold text-nuit-900 mt-12">
        Notre façon d’enseigner
      </h2>
      <p className="mt-4">
        Les séances sont centrées sur la pratique. Nous partons de votre niveau
        réel, nous travaillons sur des exemples concrets et nous restons en
        individuel ou en petit groupe. Pour l’IA, nous insistons aussi sur les
        bons réflexes : vérifier les réponses et protéger ses données.
      </p>

      <h2 className="text-2xl font-bold text-nuit-900 mt-12">Le fondateur</h2>
      <p className="mt-4">
        Alassane Diarra a travaillé trois ans dans l’enseignement privé
        sénégalais, comme assistant pédagogique et responsable informatique. Il
        a créé{" "}
        <a href={contact.siteAgence} className="lien">
          ASD Lasli-Tech
        </a>
        , société basée à Dakar qui propose des solutions informatiques et d’IA
        aux écoles et aux PME, et anime les formations d’ASD Académie.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 mt-12 text-base text-center">
        <Link
          href="/formations"
          className="bouton-principal"
        >
          Voir les formations
        </Link>
        <Link
          href="/contact"
          className="bouton-contour"
        >
          Nous contacter
        </Link>
      </div>
      </div>
    </div>
    </>
  );
}

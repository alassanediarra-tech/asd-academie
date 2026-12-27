import Link from "next/link";
import { ChevronDown } from "lucide-react";
import Atelier from "@/components/accueil/Atelier";
import Etapes from "@/components/accueil/Etapes";
import Orientation from "@/components/accueil/Orientation";
import IconeModule from "@/components/IconeModule";
import { lienWhatsApp, messageEcole, modules } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="bg-nuit-900 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 pt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24 lg:pt-16">
          <div>
            <h1 className="text-[2.5rem] font-bold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
              Le numérique et l’IA s’apprennent en pratiquant.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300 md:text-xl md:leading-9">
              ASD Académie forme les étudiants, les professionnels et les
              entrepreneurs, en individuel ou en petit groupe, à Dakar et en
              ligne.
            </p>
            <div className="mt-9 flex flex-col gap-3 text-center sm:flex-row">
              <a href="#orientation" className="bouton-principal">
                Trouver mon module
              </a>
              <Link
                href="/formations"
                className="rounded-lg border border-white/40 px-6 py-3.5 font-semibold transition-colors hover:border-white hover:bg-white/10"
              >
                Voir les formations
              </Link>
            </div>
          </div>
          <Atelier />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">
              Quatre modules de&nbsp;12&nbsp;heures
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Choisissez un module pour voir ce que vous y apprendrez.
            </p>
          </div>
          <div className="border-t border-slate-300">
            {modules.map((module) => (
              <details key={module.slug} name="modules" className="group border-b border-slate-300">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-6 [&::-webkit-details-marker]:hidden">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brume text-nuit-700 transition-colors group-open:bg-soleil-500 group-open:text-nuit-900">
                    <IconeModule nom={module.icone} />
                  </span>
                  <span className="flex-1 font-heading text-xl font-bold md:text-2xl">
                    {module.nom}
                  </span>
                  <ChevronDown
                    className="h-6 w-6 shrink-0 text-slate-500 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="pb-8 sm:pl-16">
                  <p className="text-lg text-slate-600">{module.resume}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-soleil-600">
                    {module.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <Link
                    href={`/inscription?module=${module.slug}`}
                    className="lien mt-5 inline-block"
                  >
                    M’inscrire à ce module
                  </Link>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="orientation" className="scroll-mt-16 bg-soleil-500">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">
              Quel module est fait pour vous&nbsp;?
            </h2>
            <p className="mt-4 text-lg text-nuit-800">
              Trois questions pour vous orienter. Vos réponses restent sur votre
              appareil.
            </p>
          </div>
          <Orientation />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <h2 className="text-3xl font-bold leading-tight md:text-4xl lg:sticky lg:top-28 lg:self-start">
          De votre premier message à la formation
        </h2>
        <Etapes />
      </section>

      <section className="bg-nuit-800 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold md:text-4xl">
              Vous dirigez un établissement&nbsp;?
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-300">
              Nos parcours de 8 semaines sont construits avec vous et adaptés au
              niveau et à la filière de vos étudiants.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 text-center sm:flex-row lg:flex-col">
            <a
              href={lienWhatsApp(messageEcole)}
              target="_blank"
              rel="noopener noreferrer"
              className="bouton-principal"
            >
              Parler de votre établissement
            </a>
            <Link
              href="/formations#ecoles"
              className="rounded-lg border border-white/40 px-6 py-3.5 font-semibold transition-colors hover:border-white hover:bg-white/10"
            >
              Voir les parcours pour écoles
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

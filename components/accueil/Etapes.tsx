"use client";

import { useEffect, useRef } from "react";

const etapes = [
  {
    titre: "Vous nous écrivez",
    texte: "Par le formulaire d’inscription ou sur WhatsApp. Cela ne vous engage pas.",
  },
  {
    titre: "Nous faisons le point",
    texte: "Un premier échange pour préciser votre besoin, votre niveau et le tarif.",
  },
  {
    titre: "Vous choisissez vos horaires",
    texte: "Les 12 heures du module sont réparties selon vos disponibilités.",
  },
  {
    titre: "Vous pratiquez",
    texte: "À Dakar ou en ligne, sur des exemples proches de vos études ou de votre travail.",
  },
];

// La ligne se remplit au fil du défilement (pleine sans JavaScript
// ou si le visiteur préfère réduire les animations).
export default function Etapes() {
  const liste = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = liste.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let image = 0;
    const calculer = () => {
      image = 0;
      const { top, height } = el.getBoundingClientRect();
      const avance = (window.innerHeight * 0.65 - top) / height;
      const part = Math.min(1, Math.max(0, avance));
      el.style.setProperty("--avance", String(part));
      Array.from(el.children).forEach((li, i) => {
        li.toggleAttribute("data-inactif", part < i / etapes.length + 0.02);
      });
    };
    const demander = () => {
      if (!image) image = requestAnimationFrame(calculer);
    };
    calculer();
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander);
    return () => {
      cancelAnimationFrame(image);
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
    };
  }, []);

  return (
    <ol ref={liste} className="ligne-etapes relative space-y-10 pl-16">
      {etapes.map((etape, i) => (
        <li key={etape.titre} className="group relative last:before:absolute last:before:-left-16 last:before:bottom-0 last:before:top-6 last:before:z-[1] last:before:w-11 last:before:bg-white">
          <span
            aria-hidden="true"
            className="absolute -left-16 top-0 z-10 grid h-11 w-11 place-items-center rounded-full bg-soleil-500 font-heading text-lg font-bold text-nuit-900 transition-colors duration-300 group-data-inactif:bg-slate-200 group-data-inactif:text-slate-600"
          >
            {i + 1}
          </span>
          <h3 className="pt-1.5 text-xl font-bold">{etape.titre}</h3>
          <p className="mt-2 text-lg text-slate-600">{etape.texte}</p>
        </li>
      ))}
    </ol>
  );
}

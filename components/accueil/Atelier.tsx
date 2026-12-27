"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Laptop, Pause, Play, Printer, Router, Smartphone } from "lucide-react";
import IconeModule from "@/components/IconeModule";
import { modules } from "@/lib/site";

const DUREE = 6500;

function Bureautique() {
  const lignes = [
    ["Awa", "14"],
    ["Moussa", "12"],
    ["Fatou", "16"],
  ];
  return (
    <div className="font-medium">
      <p className="etape mb-3 rounded-md bg-brume px-3 py-2 text-sm text-nuit-700">
        <span className="mr-3 text-slate-500">B5</span>
        <span className="saisie">=MOYENNE(B2:B4)</span>
      </p>
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-nuit-700 text-white">
            <th className="border border-slate-200 px-3 py-2">Élève</th>
            <th className="border border-slate-200 px-3 py-2">Note</th>
          </tr>
        </thead>
        <tbody>
          {lignes.map(([nom, note], i) => (
            <tr key={nom} className="etape" style={{ animationDelay: `${0.2 + i * 0.25}s` }}>
              <td className="border border-slate-200 px-3 py-2">{nom}</td>
              <td className="border border-slate-200 px-3 py-2">{note}</td>
            </tr>
          ))}
          <tr className="etape bg-soleil-50" style={{ animationDelay: "2s" }}>
            <td className="border border-slate-200 px-3 py-2">Moyenne</td>
            <td className="border-2 border-soleil-500 px-3 py-2 font-bold">14</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function Ia() {
  return (
    <div className="space-y-4">
      <div className="etape">
        <p className="text-sm text-slate-500">Demande trop vague</p>
        <p className="mt-1 rounded-xl bg-brume px-4 py-3 text-slate-500 line-through">
          Écris un mail.
        </p>
      </div>
      <div className="etape" style={{ animationDelay: "0.9s" }}>
        <p className="text-sm text-slate-500">Demande précise</p>
        <p className="mt-1 rounded-xl bg-nuit-700 px-4 py-3 text-white">
          Rédige un mail court et poli à mon professeur pour lui demander un
          rendez-vous mardi matin.
        </p>
      </div>
      <p
        className="etape flex items-center gap-2 font-medium text-nuit-900"
        style={{ animationDelay: "2s" }}
      >
        <Check className="h-5 w-5 text-soleil-600" aria-hidden="true" />
        Relire et vérifier avant d’envoyer
      </p>
    </div>
  );
}

function Site() {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200">
      <p className="border-b border-slate-200 bg-brume px-4 py-2 text-sm text-slate-500">
        couture-exemple.sn
      </p>
      <div className="p-4">
        <div className="etape flex items-center justify-between" style={{ animationDelay: "0.3s" }}>
          <span className="font-heading font-bold text-nuit-900">Couture Exemple</span>
          <span className="flex gap-2">
            <span className="h-2 w-8 rounded bg-slate-300" />
            <span className="h-2 w-8 rounded bg-slate-300" />
          </span>
        </div>
        <div className="etape mt-4 rounded-lg bg-nuit-700 p-4 text-white" style={{ animationDelay: "0.9s" }}>
          <p className="font-heading text-lg font-bold">Vos tenues sur mesure</p>
          <span
            className="etape mt-3 inline-block rounded-md bg-soleil-500 px-3 py-1.5 text-sm font-semibold text-nuit-900"
            style={{ animationDelay: "1.5s" }}
          >
            Prendre rendez-vous
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {["bg-soleil-200", "bg-slate-300", "bg-soleil-200"].map((c, i) => (
            <span
              key={i}
              className={`etape h-14 rounded-lg ${c}`}
              style={{ animationDelay: `${2 + i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Reseau() {
  const appareils = [
    { icone: Laptop, ip: "192.168.1.10" },
    { icone: Smartphone, ip: "192.168.1.11" },
    { icone: Printer, ip: "192.168.1.12" },
  ];
  return (
    <div>
      <div className="etape mx-auto w-fit rounded-xl bg-nuit-700 px-5 py-3 text-center text-white">
        <Router className="mx-auto h-7 w-7" aria-hidden="true" />
        <p className="mt-1 text-sm">192.168.1.1</p>
      </div>
      <svg viewBox="0 0 300 80" className="block h-20 w-full" preserveAspectRatio="none" aria-hidden="true">
        {[50, 150, 250].map((x) => (
          <path
            key={x}
            d={`M150 0 C150 45 ${x} 35 ${x} 80`}
            className="signal"
            fill="none"
            stroke="#e8903f"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <div className="grid grid-cols-3 gap-2">
        {appareils.map(({ icone: Icone, ip }, i) => (
          <div
            key={ip}
            className="etape rounded-xl border border-slate-200 px-1 py-3 text-center"
            style={{ animationDelay: `${0.5 + i * 0.3}s` }}
          >
            <Icone className="mx-auto h-6 w-6 text-nuit-700" aria-hidden="true" />
            <p className="mt-1 text-[0.7rem] text-slate-600 sm:text-sm">{ip}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const scenes = { bureautique: Bureautique, ia: Ia, site: Site, reseau: Reseau };

// Démonstration de l'accueil : un exemple concret par module.
// Défile toute seule jusqu'à ce que le visiteur choisisse un module.
export default function Atelier() {
  const [actif, setActif] = useState(0);
  const [auto, setAuto] = useState(true);
  const onglets = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const minuterie = setInterval(() => {
      if (!document.hidden) setActif((i) => (i + 1) % modules.length);
    }, DUREE);
    return () => clearInterval(minuterie);
  }, [auto]);

  const choisir = (i: number) => {
    setAuto(false);
    setActif(i);
  };

  const auClavier = (e: React.KeyboardEvent) => {
    const pas = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!pas) return;
    e.preventDefault();
    const i = (actif + pas + modules.length) % modules.length;
    choisir(i);
    onglets.current[i]?.focus();
  };

  const choisi = modules[actif];
  const Scene = scenes[choisi.icone];

  return (
    <div className="rounded-2xl bg-white p-4 text-nuit-900 shadow-2xl sm:p-6">
      <div
        role="tablist"
        aria-label="Exemples par module"
        onKeyDown={auClavier}
        className="grid grid-cols-4 gap-1 sm:gap-2"
      >
        {modules.map((m, i) => (
          <button
            key={m.slug}
            ref={(el) => {
              onglets.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`onglet-${m.slug}`}
            aria-selected={i === actif}
            aria-controls="scene-atelier"
            tabIndex={i === actif ? 0 : -1}
            onClick={() => choisir(i)}
            className="flex flex-col items-center gap-1.5 rounded-xl py-2.5 text-[0.6875rem] font-medium text-slate-600 transition-colors hover:bg-brume aria-selected:bg-nuit-900 aria-selected:text-white sm:text-sm"
          >
            <IconeModule nom={m.icone} />
            {m.court}
          </button>
        ))}
      </div>

      <div
        id="scene-atelier"
        role="tabpanel"
        aria-labelledby={`onglet-${choisi.slug}`}
        className="mt-5 h-[18.5rem]"
      >
        <Scene key={choisi.slug} />
      </div>

      <div className="mt-4 flex items-center justify-between gap-4 border-t border-slate-200 pt-3 text-sm text-slate-500">
        <p>Exemples fictifs de ce que vous pratiquerez</p>
        <button
          type="button"
          onClick={() => setAuto(!auto)}
          aria-label={auto ? "Arrêter le défilement" : "Reprendre le défilement"}
          className="rounded-full p-2 text-nuit-700 hover:bg-brume"
        >
          {auto ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}

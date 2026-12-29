"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

const LONGUEUR_MIN = 12;

export default function MotDePassePage() {
  const [motDePasse, setMotDePasse] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [enCours, setEnCours] = useState(false);
  const router = useRouter();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) router.replace("/login");
    });
  }, [router]);

  async function enregistrer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (motDePasse !== confirmation) {
      toast.error("Les deux mots de passe sont différents.");
      return;
    }

    setEnCours(true);
    const { error } = await supabase.auth.updateUser({ password: motDePasse });
    setEnCours(false);

    if (error) {
      console.error("Erreur changement de mot de passe :", error.code);
      toast.error(
        error.code === "same_password"
          ? "Choisissez un mot de passe différent de l’actuel."
          : error.code === "weak_password"
            ? "Ce mot de passe est trop simple. Choisissez-en un plus long."
            : "Le mot de passe n’a pas pu être changé. Reconnectez-vous, puis réessayez."
      );
      return;
    }

    toast.success("Mot de passe changé.");
    router.push("/admin");
  }

  const champ = "w-full rounded-lg border border-slate-400 bg-white p-3";

  return (
    <section className="mx-auto max-w-md px-6 py-12 md:py-20">
      <h1 className="text-3xl font-bold">Changer mon mot de passe</h1>
      <p className="mt-3 text-slate-600">
        {LONGUEUR_MIN} caractères minimum. Choisissez-en un que vous n’utilisez
        nulle part ailleurs.
      </p>
      <form onSubmit={enregistrer} className="mt-8 space-y-6">
        <div>
          <label htmlFor="nouveau" className="mb-2 block font-medium">
            Nouveau mot de passe
          </label>
          <input
            id="nouveau"
            type="password"
            autoComplete="new-password"
            required
            minLength={LONGUEUR_MIN}
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            className={champ}
          />
        </div>
        <div>
          <label htmlFor="confirmation" className="mb-2 block font-medium">
            Confirmer le mot de passe
          </label>
          <input
            id="confirmation"
            type="password"
            autoComplete="new-password"
            required
            value={confirmation}
            onChange={(e) => setConfirmation(e.target.value)}
            className={champ}
          />
        </div>
        <button
          type="submit"
          disabled={enCours}
          className="bouton-principal w-full disabled:opacity-50"
        >
          {enCours ? "Enregistrement..." : "Changer mon mot de passe"}
        </button>
      </form>
      <Link href="/admin" className="lien mt-6 inline-block">
        Retour au tableau de bord
      </Link>
    </section>
  );
}

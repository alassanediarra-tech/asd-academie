// Vérifie trois fois par jour que la base Supabase répond, avec une simple
// lecture de la table publique des formations. Un échec apparaît dans les
// journaux Netlify (Functions > verifier-base).
// Ces requêtes génèrent aussi un peu d'activité sur le projet Supabase gratuit.
export default async function verifierBase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const cle = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !cle) {
    throw new Error("Variables Supabase absentes dans Netlify.");
  }

  const reponse = await fetch(
    `${url}/rest/v1/formations?select=id,nom&is_active=eq.true`,
    { headers: { apikey: cle }, signal: AbortSignal.timeout(20_000) }
  );
  if (!reponse.ok) {
    throw new Error(`La base Supabase ne répond pas (code ${reponse.status}).`);
  }

  const formations: unknown[] = await reponse.json();
  console.log(`Base disponible, ${formations.length} formations actives.`);
}

export const config = { schedule: "0 6,12,18 * * *" };

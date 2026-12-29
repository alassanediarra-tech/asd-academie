// Envoie un email à chaque nouvelle inscription.
// Appelée par un webhook Supabase (table inscriptions, événement INSERT),
// qui doit présenter le secret ALERTE_SECRET dans l'en-tête x-alerte-secret.
//
// Variables à définir dans Netlify (jamais dans le code) :
//   ALERTE_SECRET, ALERTE_EMAILS (adresses séparées par des virgules),
//   SMTP_HOST, SMTP_PORT (465 par défaut), SMTP_USER, SMTP_PASS
import { createHash, timingSafeEqual } from "node:crypto";
import nodemailer from "nodemailer";

type Inscription = {
  nom?: string | null;
  email?: string | null;
  telephone?: string | null;
  formation?: string | null;
  message?: string | null;
};

function variable(nom: string) {
  const valeur = process.env[nom]?.trim();
  if (!valeur) throw new Error(`Variable ${nom} absente dans Netlify.`);
  return valeur;
}

function secretValide(recu: string | null) {
  const empreinte = (texte: string) =>
    createHash("sha256").update(texte).digest();
  return timingSafeEqual(
    empreinte(recu ?? ""),
    empreinte(variable("ALERTE_SECRET"))
  );
}

// Une seule ligne, longueur limitée : le visiteur a pu écrire n'importe quoi.
function ligne(valeur: string | null | undefined, max = 150) {
  return (valeur ?? "").replace(/\s+/g, " ").trim().slice(0, max) || "non indiqué";
}

function lienWhatsApp(telephone: string | null | undefined) {
  const chiffres = (telephone ?? "").replace(/\D/g, "").replace(/^00/, "");
  if (chiffres.length < 9 || chiffres.length > 15) return null;
  return `https://wa.me/${chiffres.length === 9 ? `221${chiffres}` : chiffres}`;
}

export default async function alerteInscription(requete: Request) {
  if (requete.method !== "POST") return new Response(null, { status: 405 });
  if (!secretValide(requete.headers.get("x-alerte-secret"))) {
    return new Response(null, { status: 401 });
  }

  const evenement = await requete.json().catch(() => null);
  if (evenement?.type !== "INSERT" || evenement?.table !== "inscriptions") {
    return new Response("Ignoré", { status: 200 });
  }

  const inscription: Inscription = evenement.record ?? {};
  const whatsapp = lienWhatsApp(inscription.telephone);
  const port = Number(process.env.SMTP_PORT || 465);
  const expediteur = variable("SMTP_USER");

  const transport = nodemailer.createTransport({
    host: variable("SMTP_HOST"),
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: expediteur, pass: variable("SMTP_PASS") },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 8_000,
  });

  // Texte simple : rien de ce que le visiteur a écrit n'est interprété.
  await transport.sendMail({
    from: { name: "ASD Académie", address: expediteur },
    to: variable("ALERTE_EMAILS").split(",").map((adresse) => adresse.trim()),
    subject: `Nouvelle inscription : ${ligne(inscription.nom, 60)}, ${ligne(inscription.formation, 60)}`,
    text: [
      "Nouvelle inscription sur le site ASD Académie.",
      "",
      `Nom : ${ligne(inscription.nom)}`,
      `Module : ${ligne(inscription.formation)}`,
      `Téléphone : ${ligne(inscription.telephone)}`,
      `Email : ${ligne(inscription.email)}`,
      `Message : ${ligne(inscription.message, 1000)}`,
      "",
      ...(whatsapp ? [`Répondre sur WhatsApp : ${whatsapp}`] : []),
      "Espace admin : https://academie.asdlaslitech.com/admin",
    ].join("\n"),
  });

  console.log("Alerte d'inscription envoyée.");
  return new Response("Envoyé", { status: 200 });
}

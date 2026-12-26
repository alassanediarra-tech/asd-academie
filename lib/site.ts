// Informations partagées par toutes les pages du site.
// Pour changer un contact, un module ou un parcours : modifier uniquement ce fichier.

export const contact = {
  email: "contact@asdlaslitech.com",
  telephone: "+221 77 031 65 06",
  telephoneLien: "tel:+221770316506",
  siteAgence: "https://asdlaslitech.com",
};

export function lienWhatsApp(message: string) {
  return `https://wa.me/221770316506?text=${encodeURIComponent(message)}`;
}

export const messageParticulier =
  "Bonjour, je souhaite des informations sur les formations d’ASD Académie.";

export const messageEcole =
  "Bonjour, je représente un établissement et je souhaite échanger sur les parcours d’ASD Académie.";

export const liensMenu = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/formations", label: "Formations" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const modules = [
  {
    nom: "Bureautique professionnelle",
    icone: "🖥️",
    resume:
      "Travailler efficacement avec Word, Excel, PowerPoint et Internet, à l’école comme au bureau.",
    points: [
      "Rédiger et mettre en forme un document Word",
      "Construire un tableau Excel avec des calculs simples",
      "Préparer une présentation PowerPoint claire",
    ],
  },
  {
    nom: "Initiation à l’IA",
    icone: "🤖",
    resume:
      "Comprendre les outils d’IA comme ChatGPT et Claude, et bien s’en servir au quotidien.",
    points: [
      "Formuler une demande claire et précise",
      "Utiliser l’IA pour rédiger, résumer et s’organiser",
      "Vérifier les réponses et protéger ses données",
    ],
  },
  {
    nom: "Création de site web",
    icone: "🌐",
    resume:
      "Créer un premier site simple, de l’idée à la mise en ligne.",
    points: [
      "Organiser les pages et les contenus",
      "Construire un site lisible sur téléphone",
      "Comprendre l’hébergement et le nom de domaine",
    ],
  },
  {
    nom: "Initiation au réseau informatique",
    icone: "📡",
    resume:
      "Découvrir comment les appareils communiquent et installer un petit réseau.",
    points: [
      "Comprendre le rôle du routeur, du Wi-Fi et des adresses IP",
      "Configurer un petit réseau",
      "Repérer les pannes les plus courantes",
    ],
    prerequis:
      "Il est conseillé de suivre d’abord la Bureautique, ou d’avoir un niveau équivalent.",
  },
];

export const parcours = [
  {
    nom: "Bureautique & outils numériques",
    resume:
      "Word, Excel, PowerPoint, Internet et les outils de productivité.",
    disponible: true,
  },
  {
    nom: "Intelligence artificielle",
    resume:
      "Les outils d’IA, les bonnes méthodes de travail et les usages responsables.",
    disponible: true,
  },
  { nom: "Insertion professionnelle", resume: "", disponible: false },
];

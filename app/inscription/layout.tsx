import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inscription",
  description:
    "Inscrivez-vous à un module d’ASD Académie : bureautique, IA, création de site web ou réseau informatique.",
};

export default function InscriptionLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}

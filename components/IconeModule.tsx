import { AppWindow, MessageSquareText, Network, Table2 } from "lucide-react";

const icones = {
  bureautique: Table2,
  ia: MessageSquareText,
  site: AppWindow,
  reseau: Network,
};

export type NomIcone = keyof typeof icones;

export default function IconeModule({
  nom,
  className = "h-6 w-6",
}: {
  nom: NomIcone;
  className?: string;
}) {
  const Icone = icones[nom];
  return <Icone className={className} strokeWidth={1.75} aria-hidden="true" />;
}

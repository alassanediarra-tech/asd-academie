// Logo ASD Académie : la pousse et la lune d'ASD Lasli-Tech,
// avec un livre ouvert à la place des racines.
export function Symbole({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <g
        fill="none"
        stroke="#e8903f"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M32 47V27" />
        <path d="M32 47c-6-4-14-4.5-21-3v13c7-1.5 15-1 21 3 6-4 14-4.5 21-3V44c-7-1.5-15-1-21 3Zm0 0v13" />
      </g>
      <path d="M32 31C21 32 14 26 12 15c12 0 19 6 20 16Z" fill="#e8903f" />
      <path d="M32 27c6 0 11-4 13-11-6 0-12 3-13 11Z" fill="#e8903f" />
      <path d="M55 5a7.5 7.5 0 1 0 7 10.5A6.5 6.5 0 0 1 55 5Z" fill="#e8903f" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Symbole className="h-10 w-10" />
      <span className="font-heading text-2xl font-bold tracking-tight text-white">
        <span className="text-soleil-500">ASD</span> Académie
      </span>
    </span>
  );
}

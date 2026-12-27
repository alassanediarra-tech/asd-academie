// Bandeau de titre des pages intérieures.
export default function EnTetePage({
  titre,
  children,
}: {
  titre: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="bg-nuit-900 text-white">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-10 md:pb-16 md:pt-14">
        <h1 className="text-4xl font-bold leading-tight lg:text-5xl">{titre}</h1>
        {children && (
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            {children}
          </p>
        )}
      </div>
    </header>
  );
}

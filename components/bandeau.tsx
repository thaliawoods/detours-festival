type Props = { textes: string[]; className?: string };

// texte qui défile en boucle, doublé pour un raccord sans saut
export function Bandeau({ textes, className = "" }: Props) {
  return (
    <div className={`overflow-hidden whitespace-nowrap py-2 ${className}`} aria-label={textes.join(", ")}>
      <div className="inline-flex animate-defile" aria-hidden>
        {[0, 1].map((copie) => (
          <span key={copie} className="flex">
            {[...textes, ...textes].map((t, i) => (
              <span key={i} className="px-4 text-lg font-bold uppercase tracking-wide">
                {t} <span className="pl-6">✧</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

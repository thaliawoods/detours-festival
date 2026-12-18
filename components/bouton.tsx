import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variante?: "noir" | "bleu" | "contour";
  externe?: boolean;
};

const styles = {
  noir: "bg-noir text-creme hover:bg-bleu",
  bleu: "bg-bleu text-creme hover:bg-encre hover:text-fond",
  contour: "border-2 border-current hover:bg-encre hover:text-fond hover:border-encre",
};

export function Bouton({ href, children, variante = "noir", externe }: Props) {
  const classes = `inline-block px-6 py-3 text-lg font-bold uppercase tracking-wide transition-colors ${styles[variante]}`;
  if (externe) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer">
        {children} ↗
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

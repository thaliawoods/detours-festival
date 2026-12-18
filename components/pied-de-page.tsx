import Image from "next/image";
import Link from "next/link";
import { bandeau, edition, liensLegaux, rubriques } from "@/content/site";
import { Bandeau } from "./bandeau";

export function PiedDePage() {
  return (
    <footer className="bg-bleu text-creme dark:bg-noir">
      <Bandeau textes={bandeau} className="bg-anis text-noir" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[1fr_2fr]">
        <div>
          <Image src="/brand/logo-carre-anis.svg" alt="Détours en Cinécourt" width={200} height={190} />
          <p className="mt-6 text-lg">
            {edition.salle}
            <br />
            {edition.lieu}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {rubriques.map((r) => (
            <div key={r.href}>
              <Link href={r.href} className="titre text-2xl text-anis">
                {r.label}
              </Link>
              <ul className="mt-2 space-y-1">
                {r.enfants.map((e) => (
                  <li key={e.href}>
                    <a href={e.href} className="hover:text-anis">
                      {e.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-creme/20">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-5 py-5 text-sm">
          <p>© {edition.annee} Détours en Cinécourt</p>
          <ul className="flex gap-6">
            {liensLegaux.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-anis">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

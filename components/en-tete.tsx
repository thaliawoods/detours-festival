"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BoutonTheme } from "./bouton-theme";
import { formulaireUrl, rubriques } from "@/content/site";

export function EnTete() {
  const [ouvert, setOuvert] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-encre bg-fond">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-5">
        <Link href="/" aria-label="Accueil" onClick={() => setOuvert(false)}>
          <Image src="/brand/logo-bleu.svg" alt="Détours en Cinécourt" width={150} height={76} priority className="h-14 w-auto" />
        </Link>

        {/* menu ordinateur : sous-menus au survol */}
        <nav className="hidden h-full lg:block" aria-label="Menu principal">
          <ul className="flex h-full items-center gap-1">
            {rubriques.map((r) => (
              <li key={r.href} className="group relative flex h-full items-center">
                <Link href={r.href} className="px-3 py-2 text-lg font-bold uppercase tracking-wide hover:text-bleu">
                  {r.label}
                </Link>
                <ul className="invisible absolute left-0 top-full min-w-60 border-2 border-encre bg-fond opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  {r.enfants.map((e) => (
                    <li key={e.href}>
                      <a
                        href={e.href}
                        {...(e.externe && { target: "_blank", rel: "noreferrer" })}
                        className="block px-4 py-2 text-base font-medium hover:bg-anis hover:text-noir"
                      >
                        {e.label}
                        {e.externe && " ↗"}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={formulaireUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden bg-bleu px-4 py-2 font-bold uppercase tracking-wide text-creme transition-colors hover:bg-encre hover:text-fond sm:block"
          >
            Soumettre un film
          </a>
          <BoutonTheme />
          <button
            type="button"
            className="border-2 border-encre px-3 py-2 font-bold uppercase lg:hidden"
            aria-expanded={ouvert}
            onClick={() => setOuvert(!ouvert)}
          >
            {ouvert ? "Fermer" : "Menu"}
          </button>
        </div>
      </div>

      {/* menu téléphone : plein écran */}
      {ouvert && (
        <nav className="h-[calc(100dvh-6rem)] overflow-y-auto bg-bleu px-5 py-6 text-creme lg:hidden" aria-label="Menu principal">
          {rubriques.map((r) => (
            <div key={r.href} className="mb-6">
              <Link href={r.href} onClick={() => setOuvert(false)} className="titre text-4xl">
                {r.label}
              </Link>
              <ul className="mt-2 space-y-1">
                {r.enfants.map((e) => (
                  <li key={e.href}>
                    <a href={e.href} onClick={() => setOuvert(false)} className="text-lg">
                      {e.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}

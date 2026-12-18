import Image from "next/image";
import Link from "next/link";
import { Bandeau } from "@/components/bandeau";
import { Bouton } from "@/components/bouton";
import { accueil } from "@/content/accueil";
import { programme } from "@/content/programme";
import { bandeau, chiffres, edition, formulaireUrl } from "@/content/site";

export default function Accueil() {
  return (
    <>
      {/* ouverture : charte permanente, vagues + logo */}
      <section className="relative flex min-h-[calc(100dvh-6rem)] flex-col items-center justify-center overflow-hidden bg-anis px-5 py-24 text-noir">
        <Image src="/brand/vagues-anis-blanc.svg" alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="relative flex flex-col items-center text-center">
          <Image
            src="/brand/logo-carre-bleu.svg"
            alt="Détours en Cinécourt"
            width={489}
            height={464}
            priority
            className="w-52 sm:w-72"
          />
          <p className="etiquette mt-8 bg-noir text-xl tracking-widest text-anis sm:text-2xl">
            Festival international du court métrage · {edition.numero}e édition
          </p>
          <p className="detail mt-4 text-sm font-bold sm:text-base">
            {edition.dates} · {edition.salle}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Bouton href={formulaireUrl} externe variante="bleu">
              Soumettre un film
            </Bouton>
            <Bouton href="/festival/programme">Voir le programme</Bouton>
          </div>
        </div>
      </section>

      <Bandeau textes={bandeau} className="bg-bleu text-creme" />

      {/* l'édition en cours : seul bloc aux couleurs du programme */}
      <section className="grid bg-edition text-noir md:grid-cols-2">
        <div className="relative aspect-[4/3] md:aspect-auto">
          <Image src={edition.affiche} alt="Affiche de l'édition" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center gap-6 p-10 md:p-20">
          <p className="detail text-sm">{edition.dates} · {edition.salle}</p>
          <h2 className="titre text-5xl md:text-7xl">La {edition.numero}e édition se prépare</h2>
          <p className="max-w-md text-xl font-semibold italic">{accueil.edition.texte}</p>
          <div>
            <Bouton href="/festival">Découvrir le festival</Bouton>
          </div>
        </div>
      </section>

      {/* bande-annonce */}
      <section className="bg-noir px-5 py-24 md:py-28 text-creme">
        <div className="mx-auto max-w-5xl">
          <p className="detail mb-3 text-sm text-anis">Édition {edition.numero}</p>
          <h2 className="titre mb-8 text-5xl md:text-7xl">La bande-annonce</h2>
          <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-bleu">
            <Image src="/photos/plein-air-chateau.jpg" alt="" fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover opacity-60" />
            <span className="relative flex size-24 items-center justify-center bg-anis text-4xl text-noir">▶</span>
          </div>
        </div>
      </section>

      {/* programme */}
      <section className="px-5 py-24 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="detail mb-3 text-sm text-bleu">Cinq jours, dix séances</p>
              <h2 className="titre text-5xl md:text-7xl">Le programme</h2>
            </div>
            <p className="etiquette bg-edition text-base text-noir">Exemple : édition 2026</p>
          </div>
          <div className="grid gap-px border-2 border-encre bg-encre sm:grid-cols-2 lg:grid-cols-5">
            {programme.map((j) => (
              <article key={j.jour} className="bg-fond p-6">
                <h3 className="titre text-4xl">{j.jour}</h3>
                <p className="mb-4 text-xl font-semibold italic text-bleu">{j.date}</p>
                <ul className="space-y-3">
                  {j.creneaux.map((c) => (
                    <li key={c.heure + c.titre}>
                      <span className="etiquette mr-2 bg-noir text-sm text-anis">{c.heure}</span>
                      <span className="font-semibold">{c.titre}</span>
                      {c.detail && <span className="block text-base text-encre/70">{c.detail}</span>}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <Bouton href="/festival/pass" variante="contour">
              Pass et tarifs
            </Bouton>
          </div>
        </div>
      </section>

      {/* chiffres clés */}
      <section className="bg-bleu px-5 py-24 md:py-28 text-creme">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-10 lg:grid-cols-4">
          {chiffres.map((c) => (
            <li key={c.texte}>
              <p className="titre text-6xl text-anis md:text-8xl">{c.valeur}</p>
              <p className="mt-3 text-xl font-semibold uppercase">{c.texte}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* hors les murs et scolaires : blocs image / texte */}
      <section className="grid md:grid-cols-2">
        <div className="relative aspect-[4/3]">
          <Image src="/photos/village.jpg" alt="Le village du festival" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center gap-6 bg-fond p-10 md:p-20">
          <Image src="/brand/logo-hors-les-murs.svg" alt="Détours en Cinécourt, hors les murs" width={280} height={136} />
          <h2 className="titre text-4xl md:text-5xl">{accueil.horsLesMurs.titre}</h2>
          <p className="max-w-md text-xl">{accueil.horsLesMurs.texte}</p>
          <div>
            <Bouton href="/hors-les-murs" variante="bleu">
              Voir le catalogue
            </Bouton>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-6 bg-lilas p-10 text-noir max-md:order-last md:p-20">
          <Image src="/brand/logo-scolaires.svg" alt="Détours en Cinécourt, scolaires" width={280} height={136} className="brightness-0" />
          <h2 className="titre text-4xl md:text-5xl">{accueil.scolaires.titre}</h2>
          <p className="max-w-md text-xl">{accueil.scolaires.texte}</p>
          <div>
            <Bouton href="/scolaires">Séances scolaires</Bouton>
          </div>
        </div>
        <div className="relative aspect-[4/3]">
          <Image src="/photos/film-animation.jpg" alt="Image d'un film d'animation" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      {/* association : damier de logos comme film de demain */}
      <section className="grid grid-cols-2 md:grid-cols-4">
        <Link href="/association/qui-sommes-nous" className="flex aspect-square items-center justify-center bg-noir p-8">
          <Image src="/brand/logo-carre-anis.svg" alt="" width={489} height={464} />
        </Link>
        <div className="flex aspect-square min-w-0 flex-col justify-end gap-3 bg-fond p-4 sm:p-6">
          <h2 className="titre text-3xl sm:text-5xl">{accueil.association.titre}</h2>
          <p className="hidden text-base lg:block">{accueil.association.texte}</p>
          <Link href="/association/qui-sommes-nous" className="font-bold uppercase underline">
            Qui sommes-nous
          </Link>
        </div>
        <Link href="/association/equipe" className="flex aspect-square items-center justify-center bg-lilas p-8">
          <Image src="/brand/logo-carre-bleu.svg" alt="" width={489} height={464} />
        </Link>
        <Link href="/association/editions-passees" className="relative aspect-square">
          <Image src="/photos/table-ronde.jpg" alt="Table ronde du festival" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
          <span className="etiquette absolute bottom-0 left-0 bg-anis text-noir">Éditions passées</span>
        </Link>
      </section>
    </>
  );
}

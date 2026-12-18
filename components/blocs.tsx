import Image from "next/image";
import Link from "next/link";
import type { Bloc } from "@/content/blocs";
import { programme } from "@/content/programme";
import { chiffres, tarifs, type Couleur } from "@/content/site";
import { Bouton } from "./bouton";
import { FormulaireContact } from "./formulaire-contact";

export const fonds: Record<Couleur, string> = {
  bleu: "bg-bleu text-creme",
  anis: "bg-anis text-noir",
  lilas: "bg-lilas text-noir",
  noir: "bg-noir text-creme",
  rose: "bg-rose text-creme",
};

function Titre({ children }: { children?: string }) {
  if (!children) return null;
  return <h2 className="titre mb-8 text-4xl md:text-6xl">{children}</h2>;
}

function Conteneur({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`px-5 py-20 md:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

export function Blocs({ blocs }: { blocs: Bloc[] }) {
  return blocs.map((b, i) => <UnBloc key={i} bloc={b} />);
}

function UnBloc({ bloc }: { bloc: Bloc }) {
  switch (bloc.type) {
    case "texte":
      return (
        <Conteneur>
          <div className="max-w-3xl">
            <Titre>{bloc.titre}</Titre>
            {bloc.paragraphes.map((p) => (
              <p key={p} className="mb-4 text-xl">
                {p}
              </p>
            ))}
          </div>
        </Conteneur>
      );

    case "imageTexte":
      return (
        <section className="grid md:grid-cols-2">
          <div className={`relative aspect-[4/3] ${bloc.inverse ? "md:order-last" : ""}`}>
            <Image src={bloc.image} alt={bloc.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className={`flex flex-col justify-center gap-5 p-8 md:p-16 ${fonds[bloc.couleur ?? "anis"]}`}>
            <h2 className="titre text-4xl md:text-6xl">{bloc.titre}</h2>
            {bloc.paragraphes.map((p) => (
              <p key={p} className="max-w-lg text-xl">
                {p}
              </p>
            ))}
          </div>
        </section>
      );

    case "cartes":
      return (
        <Conteneur>
          <Titre>{bloc.titre}</Titre>
          <ul className="grid gap-px border-2 border-encre bg-encre sm:grid-cols-2 lg:grid-cols-3">
            {bloc.cartes.map((c) => {
              const contenu = (
                <>
                  {c.image && (
                    <div className="relative -mx-6 -mt-6 mb-5 aspect-[4/5]">
                      <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </div>
                  )}
                  {c.etiquette && <p className="etiquette mb-3 bg-noir text-sm text-anis">{c.etiquette}</p>}
                  <h3 className="titre text-3xl">{c.titre}</h3>
                  <p className="mt-3 text-lg">{c.texte}</p>
                  {c.href && <p className="mt-4 font-bold uppercase underline">En savoir plus</p>}
                </>
              );
              return (
                <li key={c.titre} className="bg-fond">
                  {c.href ? (
                    <Link href={c.href} className="block h-full p-6 transition-colors hover:bg-anis hover:text-noir">
                      {contenu}
                    </Link>
                  ) : (
                    <div className="h-full p-6">{contenu}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Conteneur>
      );

    case "liste":
      return (
        <Conteneur>
          <Titre>{bloc.titre}</Titre>
          <ol className="max-w-4xl divide-y-2 divide-encre border-y-2 border-encre">
            {bloc.items.map((it) => (
              <li key={it.titre} className="grid gap-2 py-5 md:grid-cols-[16rem_1fr]">
                <h3 className="text-2xl font-extrabold uppercase">{it.titre}</h3>
                <p className="text-xl">{it.texte}</p>
              </li>
            ))}
          </ol>
        </Conteneur>
      );

    case "faq":
      return (
        <Conteneur>
          <Titre>{bloc.titre}</Titre>
          <div className="max-w-4xl border-t-2 border-encre">
            {bloc.questions.map((q) => (
              <details key={q.q} className="group border-b-2 border-encre">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-2xl font-bold">
                  {q.q}
                  <span className="etiquette bg-anis text-noir transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 text-xl">{q.r}</p>
              </details>
            ))}
          </div>
        </Conteneur>
      );

    case "programme":
      return (
        <Conteneur>
          <p className="etiquette mb-6 bg-edition text-noir">Exemple : édition 2026</p>
          <div className="grid gap-px border-2 border-encre bg-encre sm:grid-cols-2 lg:grid-cols-5">
            {programme.map((j) => (
              <article key={j.jour} className="bg-fond p-5">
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
        </Conteneur>
      );

    case "tarifs":
      return (
        <Conteneur className="bg-noir text-creme">
          <ul className="grid gap-px bg-creme/20 sm:grid-cols-2 lg:grid-cols-3">
            {tarifs.map((t) => (
              <li key={t.label} className="flex items-start justify-between gap-4 bg-noir p-6">
                <div>
                  <p className="etiquette bg-rose text-lg">{t.label}</p>
                  {t.detail && <p className="mt-2 text-base text-creme/70">{t.detail}</p>}
                </div>
                <p className="titre text-4xl text-anis">{t.prix}</p>
              </li>
            ))}
          </ul>
        </Conteneur>
      );

    case "chiffres":
      return (
        <Conteneur className="bg-bleu text-creme">
          <ul className="grid grid-cols-2 gap-10 lg:grid-cols-4">
            {chiffres.map((c) => (
              <li key={c.texte}>
                <p className="titre text-6xl text-anis md:text-8xl">{c.valeur}</p>
                <p className="mt-3 text-xl font-semibold uppercase">{c.texte}</p>
              </li>
            ))}
          </ul>
        </Conteneur>
      );

    case "galerie":
      return (
        <Conteneur>
          <Titre>{bloc.titre}</Titre>
          <ul className="grid grid-cols-2 gap-2 md:grid-cols-3">
            {bloc.images.map((im) => (
              <li key={im.src} className="relative aspect-square overflow-hidden">
                <Image src={im.src} alt={im.alt} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover transition-transform duration-500 hover:scale-105" />
                {im.legende && <span className="etiquette absolute bottom-0 left-0 bg-anis text-sm text-noir">{im.legende}</span>}
              </li>
            ))}
          </ul>
        </Conteneur>
      );

    case "contact":
      return (
        <Conteneur>
          <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="titre text-4xl md:text-6xl">{bloc.titre}</h2>
              <p className="mt-4 text-xl">{bloc.texte}</p>
            </div>
            <FormulaireContact sujets={bloc.sujets} />
          </div>
        </Conteneur>
      );

    case "appel":
      return (
        <Conteneur className="bg-lilas text-center text-noir">
          <div className="flex flex-col items-center gap-5">
            <h2 className="titre text-4xl md:text-6xl">{bloc.titre}</h2>
            <p className="max-w-2xl text-xl">{bloc.texte}</p>
            <Bouton href={bloc.bouton.href} externe={bloc.bouton.externe}>
              {bloc.bouton.label}
            </Bouton>
          </div>
        </Conteneur>
      );
  }
}

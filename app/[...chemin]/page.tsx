import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Blocs, fonds } from "@/components/blocs";
import { pages } from "@/content/pages";
import { rubriques } from "@/content/site";

export function generateStaticParams() {
  return Object.keys(pages).map((href) => ({ chemin: href.split("/").filter(Boolean) }));
}

export async function generateMetadata({ params }: PageProps<"/[...chemin]">): Promise<Metadata> {
  const { chemin } = await params;
  const page = pages["/" + chemin.join("/")];
  return { title: page ? `${page.titre} · Détours en Cinécourt` : "Détours en Cinécourt" };
}

export default async function PageContenu({ params }: PageProps<"/[...chemin]">) {
  const { chemin } = await params;
  const href = "/" + chemin.join("/");
  const page = pages[href];
  if (!page) notFound();

  // une page de rubrique liste ses sous-pages
  const rubrique = rubriques.find((r) => r.href === href);
  const parent = rubriques.find((r) => href.startsWith(r.href + "/"));

  return (
    <>
      <header className={`px-5 pb-16 pt-14 md:pb-20 md:pt-20 ${fonds[page.couleur]}`}>
        <div className="mx-auto max-w-7xl">
          {parent && (
            <Link href={parent.href} className="detail mb-6 inline-block text-sm hover:underline">
              ← {parent.label}
            </Link>
          )}
          {!parent && <p className="detail mb-4 text-sm">{page.surtitre}</p>}
          <h1 className="titre text-5xl md:text-7xl">{page.titre}</h1>
          <p className="mt-5 max-w-3xl text-xl font-semibold italic">{page.chapo}</p>
        </div>
      </header>

      {rubrique && (
        <nav className="grid border-b-2 border-encre sm:grid-cols-2 lg:grid-cols-3" aria-label={rubrique.label}>
          {rubrique.enfants.map((e) => (
            <a
              key={e.href}
              href={e.href}
              {...(e.externe && { target: "_blank", rel: "noreferrer" })}
              className="titre flex items-center justify-between border-encre p-6 text-3xl transition-colors hover:bg-anis hover:text-noir sm:border-r-2 max-sm:border-b-2"
            >
              {e.label}
              <span aria-hidden>{e.externe ? "↗" : "→"}</span>
            </a>
          ))}
        </nav>
      )}

      <Blocs blocs={page.blocs} />
    </>
  );
}

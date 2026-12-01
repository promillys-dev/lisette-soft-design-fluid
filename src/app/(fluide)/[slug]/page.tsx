import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Blocs } from "@/components/blocs";
import { DonneesStructurees } from "@/components/donnees-structurees";
import { pages } from "@/content";
import { filAriane, profil } from "@/lib/donnees";
import { avecVideos, chargerLctv } from "@/lib/lctv";
import { metadonnees } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Pages intérieures : une par fichier de src/content, générées à la construction du site. Une adresse inconnue passe par notFound(), donc par not-found.tsx.
export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = pages[(await params).slug];
  return page
    ? metadonnees({ titre: page.titre, description: page.description, chemin: `/${page.slug}` })
    : { title: "Page introuvable | Lisette Claudia TAME NJAMBE" };
}

export default async function Page({ params }: Props) {
  const page = pages[(await params).slug];
  if (!page) notFound();
  // LCTV : les vidéos publiées dans WordPress prennent place dans la page.
  const contenu = page.slug === "lctv" ? avecVideos(page, await chargerLctv()) : page;
  return (
    <>
      <DonneesStructurees fiches={[filAriane(page), ...(page.slug === "mon-parcours" ? [profil(page)] : [])]} />
      <main id="contenu">
        <Blocs page={contenu} />
      </main>
    </>
  );
}

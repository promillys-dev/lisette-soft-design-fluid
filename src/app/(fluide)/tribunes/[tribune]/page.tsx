import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Blocs } from "@/components/blocs";
import { DonneesStructurees } from "@/components/donnees-structurees";
import { textes } from "@/content";
import { article, filAriane } from "@/lib/donnees";
import { metadonnees } from "@/lib/site";

type Props = { params: Promise<{ tribune: string }> };

// Pages de lecture des tribunes (src/content/tribune-*.ts), générées à la construction du site.
// La page « Tribunes » elle-même est une page intérieure comme les autres : ../../[slug].
// Une adresse inconnue passe par notFound(), donc par not-found.tsx.
export function generateStaticParams() {
  return Object.keys(textes).map((slug) => ({ tribune: slug.replace("tribunes/", "") }));
}

const trouver = async (params: Props["params"]) => textes[`tribunes/${(await params).tribune}`];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tribune = await trouver(params);
  if (!tribune) return { title: "Page introuvable | Lisette Claudia TAME NJAMBE" };
  return metadonnees({
    titre: tribune.titre,
    description: tribune.description,
    chemin: `/${tribune.slug}`,
    type: "article",
  });
}

export default async function Page({ params }: Props) {
  const tribune = await trouver(params);
  if (!tribune) notFound();
  return (
    <>
      <DonneesStructurees fiches={[filAriane(tribune), article(tribune)]} />
      <main id="contenu">
        <Blocs page={tribune} />
      </main>
    </>
  );
}

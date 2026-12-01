import type { Metadata } from "next";
import { Accueil } from "@/components/accueil";
import { DonneesStructurees } from "@/components/donnees-structurees";
import { seo } from "@/lib/content";
import { personne, siteWeb } from "@/lib/donnees";
import { chargerLctv } from "@/lib/lctv";
import { metadonnees } from "@/lib/site";

export const metadata: Metadata = metadonnees({ titre: seo.title, description: seo.description, chemin: "/" });

export default async function Page() {
  return (
    <>
      <DonneesStructurees fiches={[siteWeb, personne]} />
      <Accueil forme="fluide" lctv={await chargerLctv()} />
    </>
  );
}

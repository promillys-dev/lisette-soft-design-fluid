import type { Page, Photo, Tribune } from "@/lib/blocs";
import { photos } from "@/lib/photos";
import { reseaux } from "@/lib/reseaux";
import { NOM, SITE } from "@/lib/site";

/**
 * Données structurées (schema.org) destinées aux moteurs de recherche, une fonction ou une fiche
 * par type. Elles ne disent rien que la page n'affiche pas. Rendu : components/donnees-structurees.
 */
export type Fiche = { "@type": string } & Record<string, unknown>;

const PERSONNE = `${SITE}/#personne`;

/** La personne du site : ce qu'elle fait et quels comptes sont les siens. */
export const personne: Fiche = {
  "@type": "Person",
  "@id": PERSONNE,
  name: NOM,
  url: `${SITE}/`,
  image: `${SITE}${photos.portrait.src}`,
  description:
    "Industrielle camerounaise, fondatrice d’Africa Processing Company SA, l’un des cinq premiers transformateurs de cacao du Cameroun, et de Meta Invest SA. Chevalier de l’Ordre de la Valeur.",
  jobTitle: "Fondatrice et directrice générale",
  worksFor: [
    { "@type": "Organization", name: "Africa Processing Company SA", brand: { "@type": "Brand", name: "CA’OLY" } },
    { "@type": "Organization", name: "Meta Invest SA", brand: { "@type": "Brand", name: "DENKY" } },
  ],
  award: "Chevalier de l’Ordre de la Valeur",
  nationality: { "@type": "Country", name: "Cameroun" },
  sameAs: reseaux.filter((reseau) => reseau.profil).map((reseau) => reseau.url),
};

/**
 * Le site : son nom, que Google affiche au-dessus du lien dans ses résultats à la place du domaine
 * (il ne le lit que sur la page d'accueil).
 */
export const siteWeb: Fiche = {
  "@type": "WebSite",
  "@id": `${SITE}/#site`,
  name: NOM,
  alternateName: ["Lisette Claudia TAME", "Lisette TAME"],
  url: `${SITE}/`,
  inLanguage: "fr",
  about: { "@id": PERSONNE },
};

const entete = (page: Page) => page.blocs.find((bloc) => bloc.type === "entete");

/** Fil d'Ariane de la page : l'accueil, la page parente s'il y en a une, puis la page. */
export function filAriane(page: Page): Fiche {
  const tete = entete(page);
  const etapes = [
    { nom: "Accueil", adresse: `${SITE}/` },
    ...(tete?.parent ? [{ nom: tete.parent.label, adresse: `${SITE}/${tete.parent.vers.page}` }] : []),
    { nom: tete?.surtitre ?? page.titre, adresse: `${SITE}/${page.slug}` },
  ];
  return {
    "@type": "BreadcrumbList",
    itemListElement: etapes.map((etape, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: etape.nom,
      item: etape.adresse,
    })),
  };
}

/** « Mon parcours » : la page de profil de la personne. */
export const profil = (page: Page): Fiche => ({
  "@type": "ProfilePage",
  "@id": `${SITE}/${page.slug}#profil`,
  url: `${SITE}/${page.slug}`,
  name: page.titre,
  inLanguage: "fr",
  dateModified: page.modifie,
  mainEntity: personne,
});

const adressePhoto = (photo?: Photo) => `${SITE}${(photo?.fichier ? photos[photo.fichier] : photos.portrait).src}`;

/** Une tribune : un article signé, dont le PDF est une autre présentation. */
export function article(tribune: Tribune): Fiche {
  const auteur = { "@type": "Person", "@id": PERSONNE, name: NOM, url: `${SITE}/mon-parcours` };
  return {
    "@type": "Article",
    headline: tribune.titre,
    description: tribune.description,
    inLanguage: "fr",
    mainEntityOfPage: `${SITE}/${tribune.slug}`,
    image: adressePhoto(entete(tribune)?.photo),
    author: auteur,
    publisher: auteur,
    ...(tribune.publiee && { datePublished: tribune.publiee }),
    encoding: { "@type": "MediaObject", encodingFormat: "application/pdf", contentUrl: `${SITE}${tribune.pdf}` },
  };
}

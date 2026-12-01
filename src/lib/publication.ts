import type { Bloc, Bouton, Page } from "@/lib/blocs";

/**
 * Ce qui est publié d'une page : seulement ce qui est prêt. Les contenus gardent l'emplacement de
 * ce qui manque (src/content), mais le visiteur et les moteurs de recherche ne voient ni bloc vide,
 * ni lien sans destination, ni visuel absent. Fournir l'élément suffit à le faire apparaître :
 * - bloc : retirer `enAttente` ;
 * - bouton : lui donner une destination (`vers`) ;
 * - photo : lui donner un fichier de la photothèque.
 */
const prets = (boutons?: Bouton[]) => {
  const liste = boutons?.filter((bouton) => bouton.vers);
  return liste?.length ? liste : undefined;
};

function epurer(bloc: Bloc, ancres: Set<string>): Bloc {
  switch (bloc.type) {
    case "entete":
      return {
        ...bloc,
        boutons: prets(bloc.boutons),
        photo: bloc.photo?.fichier ? bloc.photo : undefined,
        acces: bloc.acces?.filter((acces) => ancres.has(acces.ancre)),
      };
    case "texte":
    case "encadre":
      return { ...bloc, boutons: prets(bloc.boutons), photo: bloc.photo?.fichier ? bloc.photo : undefined };
    case "cartes":
      return {
        ...bloc,
        boutons: prets(bloc.boutons),
        items: bloc.items.map((carte) => (carte.bouton?.vers ? carte : { ...carte, bouton: undefined })),
      };
    case "galerie":
      return {
        ...bloc,
        boutons: prets(bloc.boutons),
        vignettes: bloc.vignettes.filter((vignette) => typeof vignette !== "string" && vignette.fichier),
      };
    case "liste":
    case "registre":
    case "tribune-une":
      return { ...bloc, boutons: prets(bloc.boutons) };
    case "suite":
      return { ...bloc, boutons: prets(bloc.boutons) ?? [] };
    default:
      return bloc;
  }
}

export function publier<P extends Page>(page: P): P {
  const blocs = page.blocs.filter((bloc) => !bloc.enAttente);
  const ancres = new Set(blocs.flatMap((bloc) => bloc.id ?? []));
  return { ...page, blocs: blocs.map((bloc) => epurer(bloc, ancres)) };
}

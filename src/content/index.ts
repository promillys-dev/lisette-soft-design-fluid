import type { Page, Tribune } from "@/lib/blocs";
import { publier } from "@/lib/publication";
import { typographier } from "@/lib/typo";
import { page as contact } from "./contact";
import { page as engagement } from "./engagement-humain";
import { page as expertise } from "./expertise-etats";
import { page as lctv } from "./lctv";
import { conditions, confidentialite, cookies, mentionsLegales } from "./legales";
import { page as vision } from "./ma-vision";
import { page as parcours } from "./mon-parcours";
import { page as realisations } from "./realisations-industrielles";
import { page as presse } from "./salle-de-presse";
import { tribuneIndustriels } from "./tribune-industriels";
import { tribuneRegions } from "./tribune-regions";
import { page as tribunes } from "./tribunes";

/** Seul ce qui est prêt est publié, puis passe par la micro-typographie française (espaces insécables). */
const preparer = <P extends Page>(liste: P[]): Record<string, P> =>
  Object.fromEntries(liste.map((page) => [page.slug, typographier(publier(page))]));

/** Pages intérieures, indexées par slug (voir lib/menu.ts) : les neuf menus, puis les pages légales. */
export const pages: Record<string, Page> = preparer([
  parcours,
  vision,
  realisations,
  expertise,
  engagement,
  tribunes,
  lctv,
  presse,
  contact,
  mentionsLegales,
  confidentialite,
  cookies,
  conditions,
]);

/** Pages de lecture des tribunes, indexées par slug (« tribunes/… »), la plus récente d'abord. */
export const textes: Record<string, Tribune> = preparer([tribuneRegions, tribuneIndustriels]);

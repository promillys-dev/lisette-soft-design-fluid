import type { MetadataRoute } from "next";
import { pages, textes } from "@/content";
import { MODIFIE } from "@/lib/content";
import { SITE } from "@/lib/site";

/**
 * /sitemap.xml : l'accueil, les pages intérieures et les tribunes, avec la date de leur dernière
 * modification (`modifie` dans src/content, MODIFIE pour l'accueil). Google ignore la fréquence et
 * la priorité : elles ne sont pas déclarées. Les PDF n'y figurent pas, leur texte est sur la page de
 * lecture (next.config.ts). Une date n'est utile que juste : la changer avec le contenu, pas avant.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, lastModified: MODIFIE },
    ...[...Object.values(pages), ...Object.values(textes)].map((page) => ({
      url: `${SITE}/${page.slug}`,
      lastModified: page.modifie,
    })),
  ];
}

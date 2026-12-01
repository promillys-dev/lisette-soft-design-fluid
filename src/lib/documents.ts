/**
 * Documents à lire en ligne et à télécharger, déposés dans public/documents. Le nom du fichier
 * est celui que reçoit le visiteur qui télécharge.
 */
export const documents = {
  /* Tribunes (PDF mis en page, fournis par la cliente) */
  tribuneRegions: "/documents/tribune-le-developpement-du-cameroun-par-les-regions.pdf",
  tribuneIndustriels: "/documents/tribune-l-afrique-ne-se-developpera-pas-sans-ses-industriels.pdf",
} as const;

/**
 * Page de lecture de chaque tribune en PDF : c'est elle que Google doit retenir des deux versions du
 * même texte (next.config.ts le lui indique sur le PDF).
 */
export const pagesTribunes = {
  tribuneRegions: "tribunes/le-developpement-du-cameroun-par-les-regions",
  tribuneIndustriels: "tribunes/l-afrique-ne-se-developpera-pas-sans-ses-industriels",
} as const satisfies Record<keyof typeof documents, string>;

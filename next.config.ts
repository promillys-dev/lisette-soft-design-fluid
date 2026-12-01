import type { NextConfig } from "next";
import { documents, pagesTribunes } from "./src/lib/documents";
import { SITE } from "./src/lib/site";

/** Adresse que Vercel donne au projet : une copie complète du site, en plus du domaine. */
const COPIE = "lisette-soft-design-fluid.vercel.app";

const nextConfig: NextConfig = {
  // La copie renvoie au domaine, pour que les moteurs de recherche n'aient qu'un site. Sans objet
  // (et en boucle) si cette adresse redevenait celle du site.
  async redirects() {
    if (new URL(SITE).host === COPIE) return [];
    return [
      {
        source: "/:chemin*",
        has: [{ type: "host", value: COPIE }],
        destination: `${SITE}/:chemin*`,
        permanent: true,
      },
    ];
  },
  // Le PDF d'une tribune désigne sa page de lecture comme version de référence du même texte.
  async headers() {
    return Object.entries(documents).map(([cle, chemin]) => ({
      source: chemin,
      headers: [
        { key: "Link", value: `<${SITE}/${pagesTribunes[cle as keyof typeof documents]}>; rel="canonical"` },
      ],
    }));
  },
};

export default nextConfig;

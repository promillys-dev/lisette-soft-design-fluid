import type { Fiche } from "@/lib/donnees";

/** Données structurées de la page (lib/donnees.ts), une balise par fiche. */
export function DonneesStructurees({ fiches }: { fiches: Fiche[] }) {
  return fiches.map((fiche) => (
    <script
      key={fiche["@type"]}
      type="application/ld+json"
      // Le JSON ne doit pas pouvoir refermer la balise : « < » est échappé.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...fiche }).replace(/</g, "\\u003c"),
      }}
    />
  ));
}

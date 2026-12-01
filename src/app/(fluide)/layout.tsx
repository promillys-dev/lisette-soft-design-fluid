import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { Coquille } from "@/components/layout/coquille";
import { Document } from "@/components/layout/document";
import { ICONES, NOM, SITE } from "@/lib/site";
import "@/styles/base.css";
import "@/styles/blobs.css";
import "@/styles/forme-fluide.css";
import "@/styles/pages.css";

// Le site : proposition fluide, servie à la racine (accueil et pages intérieures).
// L'autre proposition est rangée, hors routes, dans src/app/_propositions.
// Chaque page y ajoute ses propres titre, description et adresse canonique (metadonnees, dans
// lib/site.ts). Rien de tel ici : la page 404 en hériterait, et se dirait copie de l'accueil.
// Icônes et image de partage sont des fichiers de public/, déclarés dans lib/site.ts.
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  icons: ICONES,
  applicationName: NOM,
  authors: [{ name: NOM, url: SITE }],
  // Propriété du site dans Google Search Console : <meta name="google-site-verification">, sur toutes les pages.
  verification: { google: "mDaltgVeEizuh_M7mtGBJzULzgu4dU38d5Wh9hVBqtY" },
};
export const viewport: Viewport = { themeColor: "#F7F3EA" };

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <Document forme="fluide">
      <Coquille forme="fluide">{children}</Coquille>
      {/* Chatbot IA : widget externe, isolé dans un Shadow DOM, chargé une fois la page prête.
          `data-site` désigne ce site dans l'administration du chatbot. */}
      <Script
        src="https://admin.kamersphere.com/wp-content/plugins/chatbot-ia/public/widget.js"
        data-site="lisette-tame-fluid-design"
        data-api="https://admin.kamersphere.com/wp-json/chatbot/v1/"
        strategy="lazyOnload"
      />
    </Document>
  );
}

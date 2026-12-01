# lisette-soft-design-fluid

Site officiel de Lisette Claudia TAME NJAMBE, industrielle camerounaise, dans la direction de
design « Ivoire éditorial » (ivoire, brun profond, or ; Cormorant Garamond et Mulish) et dans sa
version fluide : le portrait se déforme dans sa découpe, les nappes dérivent et suivent le
curseur, une houle sépare les bandes, les survols sont « liquides ».

Accueil (`/`) et pages intérieures (`/mon-parcours`, `/ma-vision`, `/realisations-industrielles`,
`/expertise-etats`, `/engagement-humain`, `/tribunes`, `/lctv`, `/salle-de-presse`, `/contact`,
puis les quatre pages légales), et une page de lecture par tribune publiée (`/tribunes/…`).

Next.js 16 (App Router), React 19, TypeScript, CSS écrit à la main.

## Lancer le site

```bash
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:3000. `npm run build` construit la version de production,
`npm run lint` vérifie le code.

## Vidéos de LCTV

Les vidéos sont gérées dans WordPress par le plugin `lisette-core` (menu « Lisette ») et lues par
sa route REST `lisette/v1/lctv`. Indiquer l'adresse de l'API dans `.env.local` et dans les
variables d'environnement de l'hébergeur (Vercel), puis redéployer :

```bash
LISETTE_API_URL=https://admin.kamersphere.com/wp-json/lisette/v1
```

Si l'API est réservée aux sites connectés (Lisette → Réglages), ajouter la clé affichée à la
connexion du site dans `LISETTE_API_KEY`. Sans ces variables, ou si WordPress ne répond pas, le
site se passe des vidéos. Un programme sans vidéo est annoncé « à venir ». Une vidéo publiée apparaît sur le site dans la minute.

## Formulaires et lettre d'information

Les formulaires déposent leur message par `/api/demande` (`src/app/api/demande/route.ts`), qui le
contrôle d'après sa définition dans `src/content` puis l'envoie à WordPress
(`lisette/v1/demandes`, plugin `lisette-core` 0.5.0 ou plus récent), avec les mêmes variables
d'environnement que les vidéos. WordPress le range dans Lisette → Messages reçus et l'envoie aux
adresses enregistrées dans Lisette → Réglages. Un nouveau formulaire doit aussi être déclaré dans
`LIS_Referentials::formulaires()` du plugin, avec le même identifiant.

## Où modifier quoi

- Textes de l'accueil : `src/lib/content.ts` et `src/components/sections/` (un fichier par bloc
  du document « Menu 1 · Accueil »).
- Textes des pages intérieures : `src/content/`, un fichier par page. Chaque page est une liste
  de blocs (types dans `src/lib/blocs.ts`, rendu dans `src/components/blocs/`).
- Contenu pas encore fourni : rien de provisoire n'est publié (`src/lib/publication.ts`). Le jour
  venu : retirer `enAttente` du bloc (et de sa rubrique dans `src/lib/menu.ts`), donner une
  destination (`vers`) au bouton, un `fichier` à la photo, ou remplir `revueDePresse`
  (`src/lib/content.ts`).
- Menu et pied de page : `src/lib/menu.ts`. Adresses des liens : `src/lib/liens.ts`.
- Réseaux sociaux : `src/lib/reseaux.ts` (pied de page, pages Contact et LCTV). Un réseau ajouté
  à la liste apparaît partout.
- Documents à lire et à télécharger (PDF des tribunes) : `public/documents/`, déclarés dans
  `src/lib/documents.ts`.
- Publier une tribune : un fichier `src/content/tribune-….ts` (texte intégral) ajouté à `textes`
  (`src/content/index.ts`), son PDF et l'adresse de sa page dans `src/lib/documents.ts`, puis `page`
  et `pdf` sur sa carte (`src/content/tribunes.ts`, et `src/lib/content.ts` pour l'accueil).
  `publiee` reçoit sa date exacte de parution.
- Photos : `public/images/`, déclarées dans `src/lib/photos.ts`.
- Styles : `src/styles/base.css` (socle), `forme-fluide.css` (formes et mouvements de la version
  fluide), `pages.css` (pages intérieures).

## Référencement

- `/robots.txt` (`src/app/robots.ts`) ouvre tout le site et indique le plan du site ;
  `/sitemap.xml` (`src/app/sitemap.ts`) liste l'accueil, les pages et les tribunes, avec leur date
  de modification : le champ `modifie` de chaque contenu, à changer avec lui (`MODIFIE` dans
  `src/lib/content.ts` pour l'accueil).
- Adresse publique du site : `src/lib/site.ts`. Sur Vercel, c'est le domaine de production du
  projet ; pour un domaine définitif, le fixer avec la variable d'environnement
  `SITE_URL=https://…` puis redéployer. Adresses canoniques, aperçus de partage et plan du site
  la reprennent.
- Chaque page porte son titre (60 signes au plus), sa description (160), son adresse canonique et
  son aperçu de partage (`metadonnees()` dans `src/lib/site.ts`).
- Données structurées (schema.org) : `src/lib/donnees.ts`. Accueil : le site (`WebSite`, dont le nom
  remplace le domaine dans les résultats de Google, le même que `og:site_name`) et la personne.
  Pages intérieures : fil d'Ariane ; « Mon parcours » : page de profil ; tribunes : article.
- `next.config.ts` : l'adresse `….vercel.app` renvoie au domaine, et chaque PDF de tribune désigne
  sa page de lecture comme version de référence.
- Icônes (`public/favicon.ico`, `icon.svg`, `icon-192.png`, `apple-touch-icon.png`) et image de
  partage (`public/partage.jpg`) : produites par `python scripts/generer-images.py`, après un
  `npm run dev` ou `npm run build` (le script reprend les polices du site dans `.next`). Elles
  restent dans `public/`, déclarées par `ICONES` (`src/lib/site.ts`) : leurs adresses ne changent
  pas d'un déploiement à l'autre, condition de Google pour afficher l'icône dans ses résultats.
- Google Search Console : la balise de vérification est dans `src/app/(fluide)/layout.tsx`.

L'autre proposition de page d'accueil (« Formes et blobs ») est conservée hors routes dans
`src/app/_propositions/`, avec sa feuille `src/styles/forme-formes.css`.

## Les blobs

Toutes les formes organiques viennent de `scripts/generer-blobs.mjs`, qui écrit :

- `src/lib/blobs.ts` : tracés SVG des blobs de décor, découpes des photos, vagues entre les
  bandes ;
- `src/styles/blobs.css` : keyframes de morphing (tracé `d` des blobs, `clip-path: shape()` des
  photos).

Pour changer une forme, régler sa famille dans le script (graine, nombre de points, creux,
dérive) puis lancer `npm run blobs`. Les deux fichiers générés ne se modifient pas à la main.

Dans la page :

- `<Blob />` (`src/components/ui/blob.tsx`) pose un SVG en fond absolu (`position: absolute;
  z-index: -1`) derrière le contenu de sa bande ;
- les photos sont recadrées par `clip-path` : `url(#decoupe-…)` (découpe SVG, tous navigateurs),
  remplacé par `shape()` animé quand le navigateur le connaît ;
- `<Vague />` (`src/components/ui/vague.tsx`) sépare deux bandes de teintes différentes.

`prefers-reduced-motion` coupe toutes les animations ; les bandes sorties de l'écran mettent les
leurs en pause.

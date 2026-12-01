import { createHash } from "node:crypto";
import { pages } from "@/content";
import type { Champ, Formulaire } from "@/lib/blocs";

/**
 * Messages des formulaires (côté serveur) : contrôlés ici d'après leur définition (src/content), puis
 * déposés dans WordPress par la route « lisette/v1/demandes » du plugin lisette-core, qui les range
 * dans « Messages reçus » et les envoie aux adresses email enregistrées dans ses réglages.
 * Même adresse d'API et même clé que les vidéos de LCTV (lib/lctv.ts).
 */
export type Demande = {
  formulaire: string;
  page: string;
  nom: string;
  email: string;
  champs: { label: string; valeur: string }[];
};

/** Ce que le visiteur doit lire quand le message ne peut pas partir. */
export class Refus extends Error {
  constructor(
    message: string,
    readonly statut: number,
  ) {
    super(message);
  }
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LONGUEUR = 6000;
/** Un envoi qui n'aboutit pas dans ce délai est abandonné ; le répéter ne crée pas de doublon (référence). */
const DELAI = 20_000;

const ECHEC = "Votre message n’a pas pu être transmis. Rien n’est perdu : réessayez dans un instant.";

/** Les espaces insécables des textes du site (lib/typo.ts) n'ont pas lieu d'être dans un email. */
const simple = (texte: string) => texte.replace(/[  ]/g, " ");

function trouver(slug: string, id: string): Formulaire | undefined {
  return pages[slug]?.blocs
    .flatMap((bloc) => (bloc.type === "formulaires" ? bloc.formulaires : []))
    .find((formulaire) => formulaire.id === id);
}

function lire(champ: Champ, brut: unknown): string {
  const valeur = typeof brut === "string" ? brut.trim() : "";
  const label = simple(champ.label);
  if (!valeur) {
    if (champ.requis) throw new Refus(`Le champ « ${label} » est à remplir.`, 400);
    return "";
  }
  if (valeur.length > LONGUEUR) throw new Refus(`Le champ « ${label} » est trop long.`, 400);
  if (champ.type === "email" && !EMAIL.test(valeur)) throw new Refus("Indiquez une adresse électronique valide.", 400);
  if (champ.type === "choix" && !champ.options?.includes(valeur)) throw new Refus(`Le champ « ${label} » est à revoir.`, 400);
  if (champ.type === "case") return "Oui";
  return simple(valeur);
}

/** Message d'un formulaire d'une page : `valeurs` donne la valeur de chaque champ, par son rang. */
export function demande(slug: string, id: string, valeurs: Record<string, unknown>): Demande {
  const formulaire = trouver(slug, id);
  if (!formulaire) throw new Refus(ECHEC, 400);
  const champs = formulaire.champs.map((champ, i) => ({ champ, valeur: lire(champ, valeurs[String(i)]) }));
  return {
    formulaire: id,
    page: `/${slug}`,
    nom: champs.find(({ champ }) => /^nom\b/i.test(champ.label))?.valeur ?? "",
    email: champs.find(({ champ }) => champ.type === "email")?.valeur ?? "",
    champs: champs.filter(({ valeur }) => valeur).map(({ champ, valeur }) => ({ label: simple(champ.label), valeur })),
  };
}

/** Inscription à la lettre d'information. */
export function inscription(email: unknown, page: unknown): Demande {
  const adresse = lire({ label: "Adresse électronique", type: "email", requis: true }, email);
  return {
    formulaire: "lettre",
    page: typeof page === "string" && page.startsWith("/") ? page.slice(0, 190) : "/",
    nom: "",
    email: adresse,
    champs: [{ label: "Adresse électronique", valeur: adresse }],
  };
}

/**
 * Empreinte du visiteur, qui ne sert qu'à freiner les envois en rafale : elle change chaque jour et
 * ne permet pas de retrouver l'adresse IP, qui n'est pas transmise.
 */
export function empreinte(ip: string): string {
  const jour = new Date().toISOString().slice(0, 10);
  return createHash("sha256").update(`${jour}|${process.env.LISETTE_API_KEY ?? "lisette"}|${ip}`).digest("hex").slice(0, 32);
}

/** Dépose le message dans WordPress. */
export async function deposer(message: Demande, reference: string, visiteur: string): Promise<void> {
  const api = process.env.LISETTE_API_URL;
  if (!api) throw new Refus(ECHEC, 503);
  const cle = process.env.LISETTE_API_KEY;
  let reponse: Response;
  try {
    reponse = await fetch(`${api.replace(/\/$/, "")}/demandes`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(cle && { "X-Lisette-Key": cle }) },
      body: JSON.stringify({ ...message, reference, visiteur }),
      cache: "no-store",
      signal: AbortSignal.timeout(DELAI),
    });
  } catch (erreur) {
    console.error("Formulaire : WordPress injoignable", erreur);
    throw new Refus(ECHEC, 502);
  }
  if (reponse.ok) return;
  if (reponse.status === 429) {
    throw new Refus("Vous avez déjà envoyé plusieurs messages. Réessayez dans quelques minutes.", 429);
  }
  console.error("Formulaire : refus de WordPress", reponse.status, (await reponse.text()).slice(0, 300));
  throw new Refus(ECHEC, 502);
}

import { randomUUID } from "node:crypto";
import { demande, deposer, empreinte, inscription, Refus } from "@/lib/demandes";

/** WordPress enregistre le message puis envoie l'email : laisser le temps aux deux. */
export const maxDuration = 30;

const TAILLE = 64_000;

/** Les formulaires du site (components/blocs/interactifs, sections/lettre) déposent ici leur message. */
export async function POST(requete: Request) {
  try {
    const origine = requete.headers.get("origin");
    if (origine && new URL(origine).host !== requete.headers.get("host")) throw new Refus("Envoi refusé.", 403);

    const texte = await requete.text();
    if (texte.length > TAILLE) throw new Refus("Votre message est trop long.", 413);
    const corps = JSON.parse(texte) as Record<string, unknown>;

    // Champ caché, qu'un visiteur ne voit pas : rempli, c'est un robot. Il croit avoir réussi.
    if (corps.piege) return Response.json({ recu: true });

    const valeurs = corps.valeurs && typeof corps.valeurs === "object" ? (corps.valeurs as Record<string, unknown>) : {};
    const message =
      corps.formulaire === "lettre"
        ? inscription(valeurs.email, corps.page)
        : demande(String(corps.page ?? ""), String(corps.formulaire ?? ""), valeurs);

    const ip = requete.headers.get("x-real-ip") ?? requete.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "";
    const reference = typeof corps.reference === "string" ? corps.reference : randomUUID();
    await deposer(message, reference, empreinte(ip));
    return Response.json({ recu: true });
  } catch (erreur) {
    if (erreur instanceof Refus) return Response.json({ erreur: erreur.message }, { status: erreur.statut });
    return Response.json({ erreur: "Envoi illisible." }, { status: 400 });
  }
}

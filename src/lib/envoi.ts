/** Envoi d'un formulaire depuis le navigateur (src/app/api/demande). */
type Envoi = {
  formulaire: string;
  page: string;
  valeurs: Record<string, string>;
  /** Champ caché qui piège les robots. */
  piege: string;
  /** Propre à ce message : l'envoyer deux fois ne l'enregistre qu'une fois. */
  reference: string;
};

const ECHEC = "Votre message n’a pas pu être transmis. Vérifiez votre connexion et réessayez.";

/** Référence d'un message ; vide hors contexte sécurisé (le serveur en crée alors une). */
export const nouvelleReference = () => globalThis.crypto?.randomUUID?.() ?? "";

/** Envoie ; rend `null` si le message est bien arrivé, sinon ce qu'il faut dire au visiteur. */
export async function envoyer({ reference, ...envoi }: Envoi): Promise<string | null> {
  try {
    const reponse = await fetch("/api/demande", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reference ? { ...envoi, reference } : envoi),
    });
    if (reponse.ok) return null;
    const { erreur } = (await reponse.json()) as { erreur?: string };
    return erreur ?? ECHEC;
  } catch {
    return ECHEC;
  }
}

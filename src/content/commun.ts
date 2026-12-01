import type { Bloc } from "@/lib/blocs";

type Formulaires = Extract<Bloc, { type: "formulaires" }>;
type Encadre = Extract<Bloc, { type: "encadre" }>;

/** Conditions de reprise d'une tribune : page Tribunes et pages de lecture. */
export const reprendre: Encadre = {
  type: "encadre",
  id: "reprendre",
  fond: "sable",
  surtitre: "Reprendre une tribune",
  titre: "Vous êtes journaliste ou rédacteur en chef ?",
  corps: [
    "Mes tribunes peuvent être reprises, en tout ou en partie, à condition de citer mon nom complet, Lisette Claudia TAME NJAMBE, et la source. Pour une tribune inédite, une contribution sur un sujet d’actualité ou une demande d’entretien, écrivez au service de presse.",
  ],
  boutons: [
    { label: "Proposer un sujet de tribune", vers: { page: "salle-de-presse", ancre: "contact-presse" } },
    { label: "Entrer dans la Salle de presse", vers: { page: "salle-de-presse" } },
  ],
};

/** Mention sur la protection des données, sous chaque formulaire. */
export const protection: Formulaires["protection"] = {
  texte:
    "Les informations transmises par ces formulaires servent uniquement à traiter votre demande. Elles ne sont ni cédées ni utilisées à d’autres fins. Vous pouvez à tout moment demander à les consulter, à les corriger ou à les faire supprimer.",
  lien: { label: "Lire la politique de confidentialité", vers: { page: "politique-de-confidentialite" } },
};

/** Message affiché après l'envoi de tout formulaire (Menu 10 · Contact, bloc 7). */
export const confirmation: Formulaires["confirmation"] = {
  titre: "Merci, votre message est bien arrivé",
  texte:
    "Je vous remercie de votre confiance. Votre demande a été transmise à la personne concernée et vous recevrez une réponse dans les meilleurs délais. En attendant, je vous invite à découvrir mes tribunes et les dernières vidéos de LCTV.",
  signature: "Lisette Claudia TAME NJAMBE",
  boutons: [
    { label: "Lire mes tribunes", vers: { page: "tribunes" } },
    { label: "Regarder LCTV", vers: { page: "lctv" } },
  ],
};

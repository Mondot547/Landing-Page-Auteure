import raw from "../../content/books.json";
import site from "../../content/site.json";

export type Serie = { id: string; titre: string; accroche: string };
export type Livre = {
  id: string;
  titre: string;
  sousTitre?: string | null;
  serie?: string | null;
  tome?: string | null;
  statut: "publie" | "en-preparation";
  description: string;
  image: string;
  largeur?: number;
  hauteur?: number;
  lienAchat?: string | null;
  notifie?: boolean;
};

export const series = raw.series as unknown as Serie[];
export const livres = raw.livres as unknown as Livre[];
export const publies = livres.filter((l) => l.statut === "publie");
export const aVenir = livres.filter((l) => l.statut === "en-preparation");

// Dimensions par défaut d'une couverture si elles ne sont pas renseignées
export const dims = (l: Livre) => ({ width: l.largeur || 800, height: l.hauteur || 1130 });

export const extrait = site.extrait as { actif: boolean; titre: string; fichier: string };
export const extraitActif = extrait.actif && !!extrait.fichier;

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const AUTEURE = { nom: "Sandra Mondot", email: "sandramondot@hotmail.com", tel: "06 63 33 78 34" };

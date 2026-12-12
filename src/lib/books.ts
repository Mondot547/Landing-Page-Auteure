import raw from "../../content/books.json";

export type Serie = { id: string; titre: string; accroche: string };
export type Livre = {
  id: string;
  titre: string;
  sousTitre: string | null;
  serie: string | null;
  tome: string | null;
  statut: "publie" | "en-preparation";
  description: string;
  image: string;
  largeur: number;
  hauteur: number;
  notifie: boolean;
};

export const series = raw.series as unknown as Serie[];
export const livres = raw.livres as unknown as Livre[];
export const publies = livres.filter((l) => l.statut === "publie");
export const aVenir = livres.filter((l) => l.statut === "en-preparation");

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const AUTEURE = { nom: "Sandra Mondot", email: "sandramondot@hotmail.com", tel: "06 63 33 78 34" };

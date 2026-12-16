// OUTIL TEMPORAIRE : indique si les réglages Brevo arrivent bien au serveur.
// Il n'affiche jamais la clé. À SUPPRIMER une fois le problème réglé.
export const dynamic = "force-dynamic";

async function brevo(chemin: string, cle: string) {
  try {
    const r = await fetch(`https://api.brevo.com/v3${chemin}`, {
      headers: { "api-key": cle, accept: "application/json" },
    });
    let message = "";
    if (!r.ok) {
      const txt = await r.text();
      try {
        message = JSON.parse(txt).message || "";
      } catch {
        message = txt.slice(0, 120);
      }
    }
    return { statut: r.status, ok: r.ok, message };
  } catch {
    return { statut: 0, ok: false, message: "Connexion à Brevo impossible" };
  }
}

export async function GET() {
  const cle = (process.env.BREVO_API_KEY || "").trim().replace(/^["']|["']$/g, "");
  const listId = Number((process.env.BREVO_LIST_ID || "").replace(/[^0-9]/g, ""));

  const sortie: Record<string, unknown> = {
    BREVO_API_KEY: cle ? `présente (${cle.length} caractères)` : "ABSENTE",
    BREVO_LIST_ID: listId ? `présent (${listId})` : "ABSENT ou non numérique",
    BREVO_DOI_TEMPLATE_ID: process.env.BREVO_DOI_TEMPLATE_ID ? "renseigné" : "vide (inscription directe)",
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "ABSENTE",
  };
  if (cle) {
    sortie.compteBrevo = await brevo("/account", cle);
    if (listId) sortie.listeBrevo = await brevo(`/contacts/lists/${listId}`, cle);
  }
  return Response.json(sortie, { headers: { "cache-control": "no-store" } });
}

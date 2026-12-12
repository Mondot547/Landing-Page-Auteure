// Envoie un e-mail à tous les abonnés pour chaque livre « publie » dont "notifie" vaut false,
// puis passe "notifie" à true dans content/books.json.
import { readFileSync, writeFileSync } from "node:fs";

const FICHIER = new URL("../content/books.json", import.meta.url);
const { BREVO_API_KEY, BREVO_LIST_ID, BREVO_SENDER_EMAIL, SITE_URL } = process.env;
const NOM_EXPEDITEUR = process.env.BREVO_SENDER_NAME || "Sandra Mondot";

for (const [k, v] of Object.entries({ BREVO_API_KEY, BREVO_LIST_ID, BREVO_SENDER_EMAIL, SITE_URL })) {
  if (!v) { console.error(`Variable manquante : ${k}`); process.exit(1); }
}
const site = SITE_URL.replace(/\/$/, "");
const data = JSON.parse(readFileSync(FICHIER, "utf-8"));
const aEnvoyer = data.livres.filter((l) => l.statut === "publie" && !l.notifie);

if (!aEnvoyer.length) { console.log("Aucun nouveau livre à annoncer."); process.exit(0); }

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function html(l) {
  return `<!doctype html><html lang="fr"><body style="margin:0;background:#F4F3EF;font-family:Georgia,serif;color:#16202E">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="560" style="max-width:560px;background:#ffffff">
<tr><td style="background:#0E1B31;padding:28px;text-align:center;color:#E3C77E;font-size:26px">Sandra Mondot</td></tr>
<tr><td style="padding:32px 32px 8px;text-align:center"><p style="margin:0 0 16px;font-size:16px">Un nouveau livre vient de paraître</p>
<img src="${site}${l.image}" alt="Couverture de ${esc(l.titre)}" width="240" style="max-width:100%;height:auto"></td></tr>
<tr><td style="padding:16px 32px 32px;text-align:center">
<h1 style="font-size:28px;font-weight:normal;margin:8px 0">${esc(l.titre)}${l.tome ? " – " + esc(l.tome) : ""}</h1>
${l.sousTitre ? `<p style="font-style:italic;margin:0 0 16px;color:#566073">${esc(l.sousTitre)}</p>` : ""}
<p style="line-height:1.6;color:#566073">${esc(l.description)}</p>
<p style="margin:28px 0"><a href="${l.lienAchat || site + '/#livre'}" style="background:#C9A24D;color:#16202E;text-decoration:none;padding:12px 26px;font-family:Arial,sans-serif">${l.lienAchat ? "Acheter le livre" : "Découvrir le livre"}</a></p></td></tr>
<tr><td style="padding:16px;text-align:center;font:12px Arial,sans-serif;color:#566073">Vous recevez cet e-mail car vous êtes inscrit(e) à la newsletter de Sandra Mondot.<br><a href="{{ unsubscribe }}" style="color:#566073">Se désinscrire</a></td></tr>
</table></td></tr></table></body></html>`;
}

async function brevo(chemin, corps) {
  const r = await fetch(`https://api.brevo.com/v3${chemin}`, {
    method: "POST",
    headers: { "api-key": BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(corps),
  });
  const txt = await r.text();
  if (!r.ok) throw new Error(`Brevo ${chemin} → ${r.status} ${txt}`);
  return txt ? JSON.parse(txt) : {};
}

for (const l of aEnvoyer) {
  const sujet = `Nouveau livre : ${l.titre}${l.tome ? " – " + l.tome : ""}`;
  const { id } = await brevo("/emailCampaigns", {
    name: `Annonce – ${l.id}`,
    subject: sujet,
    sender: { name: NOM_EXPEDITEUR, email: BREVO_SENDER_EMAIL },
    htmlContent: html(l),
    recipients: { listIds: [Number(BREVO_LIST_ID)] },
  });
  await brevo(`/emailCampaigns/${id}/sendNow`, {}).catch(async (e) => {
    // sendNow répond 204 sans corps : on ignore uniquement l'erreur de parsing éventuelle
    if (!/204/.test(String(e))) throw e;
  });
  l.notifie = true;
  writeFileSync(FICHIER, JSON.stringify(data, null, 2) + "\n");
  console.log(`Annonce envoyée : ${sujet}`);
}

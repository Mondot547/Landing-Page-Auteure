import { NextResponse } from "next/server";
import { extrait, extraitActif } from "@/lib/books";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const hits = new Map<string, number[]>(); // limitation simple, par instance serveur
const FENETRE_MS = 10 * 60 * 1000;
const MAX = 5;

function limite(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < FENETRE_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX;
}

const reponse = (message: string, status = 200, extra: Record<string, unknown> = {}) =>
  NextResponse.json({ message, ...extra }, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "inconnu";
  if (limite(ip)) return reponse("Trop de tentatives. Réessayez dans quelques minutes.", 429);

  let body: { email?: unknown; consent?: unknown; website?: unknown };
  try {
    body = await req.json();
  } catch {
    return reponse("Requête invalide.", 400);
  }

  // Champ piège : un robot le remplit, un humain ne le voit pas.
  if (typeof body.website === "string" && body.website.length > 0) {
    return reponse("Merci !");
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email) || email.length > 254) return reponse("Adresse e-mail invalide.", 400);
  if (body.consent !== true) return reponse("Merci de cocher la case de consentement.", 400);

  // On nettoie les valeurs : espaces, guillemets ou texte parasite collés par erreur.
  const apiKey = (process.env.BREVO_API_KEY || "").trim().replace(/^["']|["']$/g, "");
  const listId = Number((process.env.BREVO_LIST_ID || "").replace(/[^0-9]/g, ""));
  const templateId = Number((process.env.BREVO_DOI_TEMPLATE_ID || "").replace(/[^0-9]/g, ""));
  if (!apiKey || !listId) {
    console.error(
      `Configuration Brevo incomplète : BREVO_API_KEY ${apiKey ? "présente" : "ABSENTE"}, ` +
        `BREVO_LIST_ID ${listId ? "valide" : "ABSENT ou non numérique"}`
    );
    return reponse("L’inscription est momentanément indisponible.", 503);
  }

  const site = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
  const doubleOptIn = Number.isFinite(templateId) && templateId > 0;

  const res = await fetch(
    doubleOptIn
      ? "https://api.brevo.com/v3/contacts/doubleOptinConfirmation"
      : "https://api.brevo.com/v3/contacts",
    {
      method: "POST",
      headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify(
        doubleOptIn
          ? { email, includeListIds: [listId], templateId, redirectionUrl: `${site}/merci` }
          : { email, listIds: [listId], updateEnabled: true }
      ),
    }
  );

  // 400 « déjà existant » : on répond comme un succès pour ne pas révéler qui est inscrit.
  if (res.ok || res.status === 400) {
    if (!res.ok) {
      const txt = await res.text();
      if (!/duplicate|already/i.test(txt)) {
        console.error("Brevo 400:", txt);
        return reponse("Adresse e-mail refusée. Vérifiez-la et réessayez.", 400);
      }
    }
    return reponse(
      doubleOptIn
        ? "Merci. Confirmez votre inscription depuis l’e-mail que vous allez recevoir."
        : "Merci, vous êtes bien inscrit(e).",
      200,
      !doubleOptIn && extraitActif ? { extrait: extrait.fichier } : {}
    );
  }

  console.error("Brevo erreur", res.status, await res.text());
  return reponse("L’inscription a échoué. Réessayez plus tard.", 502);
}
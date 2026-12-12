import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function page(statut: "success" | "error", contenu: object) {
  const message = `authorization:github:${statut}:${JSON.stringify(contenu)}`;
  const html = `<!doctype html><html><body><script>
(function () {
  var message = ${JSON.stringify(message)};
  function recevoir(e) {
    window.opener.postMessage(message, e.origin);
    window.removeEventListener("message", recevoir, false);
  }
  window.addEventListener("message", recevoir, false);
  window.opener.postMessage("authorizing:github", "*");
})();
</script></body></html>`;
  return new NextResponse(html, { headers: { "content-type": "text/html; charset=utf-8" } });
}

// Étape 2 : GitHub revient ici avec un code, on l'échange contre un jeton.
export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookie = req.headers.get("cookie")?.match(/decap_state=([^;]+)/)?.[1];

  if (!code || !state || state !== cookie) return page("error", { message: "Connexion refusée (état invalide)." });

  const r = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      client_id: process.env.GITHUB_OAUTH_ID,
      client_secret: process.env.GITHUB_OAUTH_SECRET,
      code,
    }),
  });
  const data = (await r.json()) as { access_token?: string; error_description?: string };
  if (!data.access_token) return page("error", { message: data.error_description || "Connexion refusée." });

  return page("success", { token: data.access_token, provider: "github" });
}

import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Étape 1 : envoie la personne vers GitHub pour s'identifier.
export async function GET(req: Request) {
  const id = process.env.GITHUB_OAUTH_ID;
  if (!id) return new NextResponse("GITHUB_OAUTH_ID manquant", { status: 500 });

  const origin = new URL(req.url).origin;
  const state = crypto.randomUUID();
  const url = new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", id);
  url.searchParams.set("redirect_uri", `${origin}/api/decap/callback`);
  url.searchParams.set("scope", "repo,user");
  url.searchParams.set("state", state);

  const res = NextResponse.redirect(url);
  res.cookies.set("decap_state", state, {
    httpOnly: true,
    secure: origin.startsWith("https"),
    sameSite: "lax",
    path: "/api/decap",
    maxAge: 600,
  });
  return res;
}

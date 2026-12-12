"use client";

import { useState, type FormEvent } from "react";

type Etat = "repos" | "envoi" | "ok" | "erreur";

export default function NewsletterForm() {
  const [etat, setEtat] = useState<Etat>("repos");
  const [message, setMessage] = useState("");
  const [lien, setLien] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setEtat("envoi");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          consent: data.get("consent") === "on",
          website: data.get("website"),
        }),
      });
      const json = (await res.json()) as { message?: string; extrait?: string };
      if (!res.ok) throw new Error(json.message || "Une erreur est survenue.");
      setEtat("ok");
      setMessage(json.message || "Merci !");
      setLien(json.extrait || "");
      form.reset();
    } catch (err) {
      setEtat("erreur");
      setMessage(err instanceof Error ? err.message : "Une erreur est survenue.");
    }
  }

  if (etat === "ok") {
    return (
      <div role="status">
        <p className="msg ok">{message}</p>
        {lien && <p><a className="btn plein" href={lien} download>Télécharger l’extrait</a></p>}
      </div>
    );
  }

  return (
    <>
      <form onSubmit={onSubmit} noValidate={false}>
        <label htmlFor="email" className="hp">Adresse e-mail</label>
        <input id="email" name="email" type="email" placeholder="votre@email.fr" required autoComplete="email" maxLength={254} />
        <div className="hp" aria-hidden="true">
          <label>Ne pas remplir <input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <button type="submit" disabled={etat === "envoi"}>
          {etat === "envoi" ? "Envoi…" : "Je m’abonne"}
        </button>
        <div className="rgpd" style={{ flexBasis: "100%" }}>
          <label>
            <input type="checkbox" name="consent" required />
            J’accepte de recevoir les annonces de nouveaux livres. Désinscription possible à tout moment depuis chaque e-mail.
          </label>
        </div>
      </form>
      <p className={`msg ${etat === "erreur" ? "err" : ""}`} role="status" aria-live="polite">{message}</p>
    </>
  );
}

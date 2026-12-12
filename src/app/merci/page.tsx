import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import { extrait, extraitActif } from "@/lib/books";

export const metadata: Metadata = { title: "Merci", robots: { index: false, follow: false } };

export default function Merci() {
  return (
    <>
      <main className="legal">
        <h1>Votre inscription est confirmée</h1>
        <p>Merci de votre confiance. Vous recevrez un message dès qu’un nouveau livre sera publié.</p>
        {extraitActif && (
          <p>
            <a className="btn plein" href={extrait.fichier} download>Télécharger : {extrait.titre}</a>
          </p>
        )}
        <Link className="retour" href="/">← Retour au site</Link>
      </main>
      <Footer />
    </>
  );
}

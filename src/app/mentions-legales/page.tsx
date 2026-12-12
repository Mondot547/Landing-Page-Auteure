import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Mentions légales" };

export default function MentionsLegales() {
  return (
    <>
      <main className="legal">
        <Link className="retour" href="/">← Retour au site</Link>
        <h1>Mentions légales</h1>
        <h2>Éditrice du site</h2>
        <p>Sandra Mondot – [statut : auteure indépendante / micro-entreprise]<br />
          [Adresse postale ou adresse de domiciliation]<br />
          [SIRET, si applicable]<br />
          E-mail : sandramondot@hotmail.com – Téléphone : 06 63 33 78 34</p>
        <p>Directrice de la publication : Sandra Mondot.</p>
        <h2>Hébergement</h2>
        <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis – vercel.com</p>
        <h2>Propriété intellectuelle</h2>
        <p>Les textes, couvertures et photographies présents sur ce site sont protégés. Toute reproduction sans autorisation écrite de l’auteure est interdite.</p>
      </main>
      <Footer />
    </>
  );
}

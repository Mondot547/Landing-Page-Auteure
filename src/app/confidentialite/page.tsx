import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Politique de confidentialité" };

export default function Confidentialite() {
  return (
    <>
      <main className="legal">
        <Link className="retour" href="/">← Retour au site</Link>
        <h1>Politique de confidentialité</h1>
        <h2>Données collectées</h2>
        <p>Lorsque vous vous abonnez à la newsletter, seule votre adresse e-mail est collectée.</p>
        <h2>Finalité et base légale</h2>
        <p>Votre adresse sert uniquement à vous prévenir lorsqu’un nouveau livre est publié. Le traitement repose sur votre consentement, que vous donnez en cochant la case du formulaire.</p>
        <h2>Prestataire</h2>
        <p>Les adresses sont conservées chez Brevo (Sendinblue SAS), prestataire d’envoi d’e-mails établi en France, qui assure aussi la gestion de la désinscription.</p>
        <h2>Durée de conservation</h2>
        <p>Votre adresse est conservée jusqu’à votre désinscription.</p>
        <h2>Vos droits</h2>
        <p>Vous pouvez à tout moment vous désinscrire via le lien présent dans chaque e-mail, ou demander l’accès, la rectification ou la suppression de vos données en écrivant à sandramondot@hotmail.com. Vous pouvez aussi saisir la CNIL (cnil.fr).</p>
        <h2>Cookies</h2>
        <p>Ce site ne dépose aucun cookie de suivi ni de publicité.</p>
      </main>
      <Footer />
    </>
  );
}

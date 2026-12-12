import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Figtree } from "next/font/google";
import { SITE_URL, publies } from "@/lib/books";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-figtree", display: "swap" });

const description =
  "Sandra Mondot, auteure. Une œuvre autour de l’observation, de la connaissance de soi et de la relation à l’autre.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Sandra Mondot – Écrire pour regarder autrement ce que nous vivons", template: "%s – Sandra Mondot" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Sandra Mondot",
    title: "Sandra Mondot – Écrire pour regarder autrement ce que nous vivons",
    description,
    images: publies[0] ? [{ url: publies[0].image, width: publies[0].largeur, height: publies[0].hauteur }] : [],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0E1B31" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${figtree.variable}`}>
      <body>{children}</body>
    </html>
  );
}

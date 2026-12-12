import Link from "next/link";
import { AUTEURE } from "@/lib/books";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} {AUTEURE.nom}</span>
        <span>
          <a href={`mailto:${AUTEURE.email}`}>{AUTEURE.email}</a> · {AUTEURE.tel}
        </span>
        <span>
          <Link href="/mentions-legales">Mentions légales</Link> ·{" "}
          <Link href="/confidentialite">Confidentialité</Link>
        </span>
      </div>
    </footer>
  );
}

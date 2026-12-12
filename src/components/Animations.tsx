"use client";

import { useEffect, useState } from "react";

const LIENS = [
  ["livre", "Le livre"],
  ["venir", "À venir"],
  ["auteure", "L’auteure"],
  ["newsletter", "Newsletter"],
] as const;

export default function Animations() {
  const [visible, setVisible] = useState(false);
  const [actif, setActif] = useState("");

  useEffect(() => {
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];

    // 1. Apparition douce des blocs au fil du défilement
    if (!reduit) {
      const io = new IntersectionObserver(
        (entrees) => {
          entrees.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        // Ce qui est déjà visible à l'arrivée reste tel quel (pas de clignotement)
        if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
          el.classList.add("reveal-wait");
          io.observe(el);
        }
      });
      cleanups.push(() => io.disconnect());
    }

    // 2. Barre de progression + menu flottant
    let raf = 0;
    const maj = () => {
      raf = 0;
      const haut = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--p", String(max > 0 ? Math.min(haut / max, 1) : 0));
      setVisible(haut > 520);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(maj);
    };
    maj();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    });

    // 3. Section active dans le menu
    const sections = LIENS.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const suivi = new IntersectionObserver(
      (entrees) => entrees.forEach((e) => e.isIntersecting && setActif(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => suivi.observe(s));
    cleanups.push(() => suivi.disconnect());

    return () => cleanups.forEach((f) => f());
  }, []);

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <div className={`flottante${visible ? " visible" : ""}`} role="navigation" aria-label="Navigation rapide" aria-hidden={!visible}>
        {LIENS.map(([id, libelle]) => (
          <a key={id} href={`#${id}`} className={actif === id ? "actif" : ""} tabIndex={visible ? 0 : -1}>
            {libelle}
          </a>
        ))}
      </div>
    </>
  );
}

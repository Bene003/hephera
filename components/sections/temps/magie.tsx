"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Small "magic" touches of the time site, shared by every page:
 * - GrilleVivante: the background grid lights up in green around the cursor (fine pointers only).
 * - TexteDecode: a mono label decodes itself, letter by letter, when it scrolls into view.
 * Both stay still for people who ask for reduced motion.
 */

const mouvementReduit = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function GrilleVivante() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || mouvementReduit()) return;

    let id = 0;
    const bouge = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      cancelAnimationFrame(id);
      id = requestAnimationFrame(() => {
        el.style.setProperty("--gx", `${x}px`);
        el.style.setProperty("--gy", `${y}px`);
        el.style.opacity = "1";
      });
    };
    const sort = () => {
      cancelAnimationFrame(id);
      el.style.opacity = "0";
    };
    parent.addEventListener("pointermove", bouge);
    parent.addEventListener("pointerleave", sort);
    return () => {
      cancelAnimationFrame(id);
      parent.removeEventListener("pointermove", bouge);
      parent.removeEventListener("pointerleave", sort);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="grille-vivante pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500"
    />
  );
}

const GLYPHES = "01<>/{}[]#$%&*+=?";

export function TexteDecode({ texte }: { texte: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [affiche, setAffiche] = useState(texte);

  useEffect(() => {
    const el = ref.current;
    if (!el || mouvementReduit()) return;
    let id = 0;
    const obs = new IntersectionObserver(
      ([entree]) => {
        if (!entree?.isIntersecting) return;
        obs.disconnect();
        const debut = performance.now();
        const duree = 300 + texte.length * 24;
        const tic = (maintenant: number) => {
          const k = (maintenant - debut) / duree;
          if (k >= 1) {
            setAffiche(texte);
            return;
          }
          const fixes = Math.floor(k * texte.length);
          let s = "";
          for (let i = 0; i < texte.length; i++) {
            const c = texte[i];
            s += i < fixes || c === " " || c === "·" ? c : GLYPHES[(Math.floor(maintenant / 45) + i * 7) % GLYPHES.length];
          }
          setAffiche(s);
          id = requestAnimationFrame(tic);
        };
        id = requestAnimationFrame(tic);
      },
      { threshold: 0.6 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(id);
    };
  }, [texte]);

  return (
    <span ref={ref}>
      <span className="sr-only">{texte}</span>
      <span aria-hidden>{affiche}</span>
    </span>
  );
}

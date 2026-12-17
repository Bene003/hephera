"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LOGOS_CLIENTS } from "@/components/sections/ville/logos-clients";
import type { Locale } from "@/lib/i18n";
import { GrilleVivante, TexteDecode } from "./magie";

/**
 * Hero of the "time" site: an hourglass whose grey sand drains while a team does repetitive
 * tasks by hand (hours lost), then turns green and flows back UP (automation gives the hours
 * back). The task list beside it follows the sand: each row is lost, then automated.
 */

const TEXTES = {
  fr: {
    surtitre: "Automatisation · Agents IA · Intégrations",
    titre: ["Vos heures filent.", "Je les fais remonter."],
    sous:
      "Relances, saisies, copier-coller, rapports : j'installe des automatisations et des agents IA qui font ces tâches à la place de vos équipes. Vous gardez le contrôle, elles retrouvent leur temps.",
    cta: "Réserver un appel de 20 min",
    perdu: "perdues",
    rendu: "rendues à l'équipe",
    automatise: "automatisé",
    manuel: "à la main",
    confiance: "Ils m'ont fait confiance",
    toucher: "touchez le sablier pour les rendre",
    rendre: "Rendre les heures",
    taches: [
      { nom: "Saisir les factures", h: 5 },
      { nom: "Relancer les clients", h: 3 },
      { nom: "Copier d'un outil à l'autre", h: 4 },
      { nom: "Préparer le rapport du lundi", h: 3 },
    ],
  },
  en: {
    surtitre: "Automation · AI agents · Integrations",
    titre: ["Your hours slip away.", "I bring them back."],
    sous:
      "Follow-ups, data entry, copy-paste, reports: I set up automations and AI agents that do these tasks for your team. You stay in control, they get their time back.",
    cta: "Book a 20-min call",
    perdu: "lost",
    rendu: "given back to the team",
    automatise: "automated",
    manuel: "by hand",
    confiance: "They trusted me",
    toucher: "tap the hourglass to bring them back",
    rendre: "Give the hours back",
    taches: [
      { nom: "Typing in invoices", h: 5 },
      { nom: "Chasing clients", h: 3 },
      { nom: "Copying between tools", h: 4 },
      { nom: "Building Monday's report", h: 3 },
    ],
  },
} as const;

/* Timeline of one loop, in ms. */
const DRAIN = 5200; // grey sand falls: hours lost
const BASCULE = 1000; // the sand turns green
const REMONTE = 4200; // the sand flows back up: hours given back
const TENUE = 3400; // hold on the result
const CYCLE = DRAIN + BASCULE + REMONTE + TENUE;

/* Moment of the loop → sand level p (0 = all on top, 1 = all at the bottom), phase, colour mix. */
function etat(t: number) {
  const lisse = (x: number) => x * x * (3 - 2 * x);
  if (t < DRAIN) return { p: t / DRAIN, phase: "perte" as const, braise: 0 };
  if (t < DRAIN + BASCULE)
    return { p: 1, phase: "bascule" as const, braise: lisse((t - DRAIN) / BASCULE) };
  if (t < DRAIN + BASCULE + REMONTE) {
    const k = (t - DRAIN - BASCULE) / REMONTE;
    return { p: 1 - lisse(k), phase: "remonte" as const, braise: 1 };
  }
  /* The last moment of the hold: the sand goes back to grey before the next week starts. */
  const fin = (t - DRAIN - BASCULE - REMONTE) / TENUE;
  const retour = Math.max(0, (fin - 0.8) / 0.2);
  return { p: 0, phase: "tenue" as const, braise: 1 - lisse(retour) };
}

/* Hourglass geometry (viewBox 0 0 200 320). */
const CX = 100;
const HAUT = 26;
const COL = 160;
const BAS = 294;
const LARGE = 68;
const ETROIT = 3.2;
const demi = (tn: number) => ETROIT + (LARGE - ETROIT) * Math.sqrt(Math.max(0, 1 - tn * tn));
const demiHaut = (y: number) => demi((y - HAUT) / (COL - HAUT));
const demiBas = (y: number) => demi((BAS - y) / (BAS - COL));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

function contourVerre() {
  const g: string[] = [];
  const d: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const y = lerp(HAUT, COL, i / 40);
    g.push(`${(CX - demiHaut(y)).toFixed(2)},${y.toFixed(2)}`);
    d.push(`${(CX + demiHaut(y)).toFixed(2)},${y.toFixed(2)}`);
  }
  for (let i = 1; i <= 40; i++) {
    const y = lerp(COL, BAS, i / 40);
    g.push(`${(CX - demiBas(y)).toFixed(2)},${y.toFixed(2)}`);
    d.push(`${(CX + demiBas(y)).toFixed(2)},${y.toFixed(2)}`);
  }
  return `M${g.join(" L")} L${d.reverse().join(" L")} Z`;
}
const VERRE = contourVerre();

/* Top sand: a surface that sinks toward the neck, with a small funnel in its middle. */
function sableHaut(p: number) {
  if (p >= 0.995) return { d: "", surface: COL };
  const s = lerp(58, COL - 3, p);
  const creux = 7 * (1 - p);
  const pts: string[] = [];
  for (let i = 0; i <= 24; i++) {
    const x = lerp(CX - demiHaut(s), CX + demiHaut(s), i / 24);
    const u = Math.abs((x - CX) / demiHaut(s));
    pts.push(`${x.toFixed(2)},${(s + creux * Math.max(0, 1 - u * 1.6)).toFixed(2)}`);
  }
  const mur: string[] = [];
  for (let i = 0; i <= 16; i++) {
    const y = lerp(s, COL, i / 16);
    mur.push(`${(CX + demiHaut(y)).toFixed(2)},${y.toFixed(2)}`);
  }
  const murG: string[] = [];
  for (let i = 16; i >= 0; i--) {
    const y = lerp(s, COL, i / 16);
    murG.push(`${(CX - demiHaut(y)).toFixed(2)},${y.toFixed(2)}`);
  }
  return { d: `M${pts.join(" L")} L${mur.join(" L")} L${murG.join(" L")} Z`, surface: s + creux };
}

/* Bottom sand: a heap that grows. */
function sableBas(p: number) {
  if (p <= 0.005) return { d: "", sommet: BAS };
  const base = lerp(BAS, 214, p);
  const sommet = base - 20 * Math.min(1, p * 3);
  const pts: string[] = [];
  for (let i = 0; i <= 24; i++) {
    const x = lerp(CX - demiBas(base), CX + demiBas(base), i / 24);
    const u = Math.abs((x - CX) / demiBas(base));
    const y = base - (base - sommet) * Math.pow(Math.max(0, 1 - u), 1.3);
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  const mur: string[] = [];
  for (let i = 0; i <= 16; i++) {
    const y = lerp(base, BAS, i / 16);
    mur.push(`${(CX + demiBas(y)).toFixed(2)},${y.toFixed(2)}`);
  }
  const murG: string[] = [];
  for (let i = 16; i >= 0; i--) {
    const y = lerp(base, BAS, i / 16);
    murG.push(`${(CX - demiBas(y)).toFixed(2)},${y.toFixed(2)}`);
  }
  return { d: `M${pts.join(" L")} L${mur.join(" L")} L${murG.join(" L")} Z`, sommet };
}

function melange(a: [number, number, number], b: [number, number, number], k: number) {
  return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], k))).join(",")})`;
}
const GRIS_CLAIR: [number, number, number] = [196, 192, 186];
const GRIS_SOMBRE: [number, number, number] = [138, 133, 126];
const BRAISE_CLAIR: [number, number, number] = [127, 220, 166];
const BRAISE_SOMBRE: [number, number, number] = [15, 133, 75];

export function HeroTemps({ locale }: { locale: Locale }) {
  const t = TEXTES[locale];
  const [temps, setTemps] = useState(0);
  const [anime, setAnime] = useState(true);
  const debut = useRef<number | null>(null);
  /* The hourglass leans toward the cursor; its glass reflection slides the other way. */
  const support = useRef<HTMLDivElement>(null);
  const cible = useRef({ x: 0, y: 0 });
  const penche = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // No motion: show the result, hours given back.
      const fixe = requestAnimationFrame(() => {
        setTemps(DRAIN + BASCULE + REMONTE + 200);
        setAnime(false);
      });
      return () => cancelAnimationFrame(fixe);
    }

    const finePointe = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const bouge = (e: PointerEvent) => {
      const el = support.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const borne = (v: number) => Math.max(-1, Math.min(1, v));
      cible.current = {
        x: borne((e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)),
        y: borne((e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)),
      };
    };
    if (finePointe) window.addEventListener("pointermove", bouge, { passive: true });

    let id = 0;
    const tic = (maintenant: number) => {
      if (debut.current === null) debut.current = maintenant;
      setTemps((maintenant - debut.current) % CYCLE);
      const el = support.current;
      if (el && finePointe) {
        const c = cible.current;
        const v = penche.current;
        v.x += (c.x - v.x) * 0.06;
        v.y += (c.y - v.y) * 0.06;
        el.style.transform = `perspective(900px) rotateY(${(v.x * 12).toFixed(2)}deg) rotateX(${(-v.y * 8).toFixed(2)}deg)`;
        el.style.setProperty("--reflet", (-v.x).toFixed(3));
      }
      id = requestAnimationFrame(tic);
    };
    id = requestAnimationFrame(tic);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("pointermove", bouge);
    };
  }, []);

  /* Touching the hourglass while the hours drain hands them over to the "agent" at once. */
  const rendreMaintenant = () => {
    if (etat(temps).phase !== "perte") return;
    debut.current = performance.now() - DRAIN;
  };

  const { p, phase, braise } = etat(temps);
  const haut = sableHaut(p);
  const bas = sableBas(p);
  const clair = melange(GRIS_CLAIR, BRAISE_CLAIR, braise);
  const sombre = melange(GRIS_SOMBRE, BRAISE_SOMBRE, braise);

  /* Falling (or rising) grains through the neck. */
  const coule = phase === "perte" || phase === "remonte";
  const grains: { y: number; x: number; r: number }[] = [];
  if (coule) {
    const de = phase === "perte" ? COL - 4 : bas.sommet;
    const vers = phase === "perte" ? bas.sommet : haut.surface;
    for (let i = 0; i < 16; i++) {
      const k = ((temps / 520 + i / 16) % 1 + 1) % 1;
      grains.push({
        y: lerp(de, vers, k),
        x: CX + Math.sin(i * 12.9 + temps / 90) * 0.9,
        r: 1 + ((i * 7) % 3) * 0.35,
      });
    }
  }

  /* Green sparks escaping from the top once the hours come back. */
  const etincelles: { x: number; y: number; r: number; a: number }[] = [];
  if (anime && phase !== "perte" && braise > 0.02) {
    const depuis = temps - DRAIN;
    const VIE = 2600;
    for (let i = 0; i < 34; i++) {
      const k = ((depuis + (i / 34) * VIE) % VIE) / VIE;
      const h1 = ((i * 9301 + 49297) % 233280) / 233280;
      const h2 = ((i * 4271 + 1237) % 1000) / 1000;
      etincelles.push({
        x: 34 + h1 * 132 + Math.sin(k * Math.PI * 2 + i) * 7 - k * 28,
        y: 8 - k * (140 + h2 * 60),
        r: 1.1 + h2 * 2.1,
        a: braise * Math.sin(Math.PI * k) * (0.5 + h2 * 0.5),
      });
    }
  }

  /* Hours: lost while draining, given back while rising. */
  const total = t.taches.reduce((s, x) => s + x.h, 0);
  const heures = Math.round(p * total);
  const rendues =
    phase === "remonte" || phase === "tenue" || (phase === "bascule" && braise > 0.5);
  const compteur = rendues ? total - heures : heures;

  /* The one task the sand is measuring right now, as a tiny caption under the hourglass. */
  const n = t.taches.length;
  const rang = rendues
    ? Math.min(n - 1, Math.floor((1 - p) * n))
    : Math.min(n - 1, Math.floor(p * n));
  const tache = t.taches[rang];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-white">
        {/* Technical backdrop: a faint grid and a green glow behind the hourglass. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(rgba(7,7,10,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(7,7,10,0.06)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_70%_45%,black,transparent_75%)]"
        />
        <GrilleVivante />
        <div
          aria-hidden
          className="pointer-events-none absolute right-[6%] top-[12%] -z-10 size-[36rem] rounded-full bg-vert-300/30 blur-[130px]"
          style={{ opacity: 0.15 + braise * 0.85 }}
        />

        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-14 pt-10 sm:px-8 md:min-h-[calc(100svh-4.5rem-5.5rem)] md:grid-cols-[1.15fr_1fr] md:gap-8 md:pb-16 md:pt-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-vert-600">
              <TexteDecode texte={t.surtitre} />
            </p>
            <h1 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-ink-950 sm:text-6xl">
              {t.titre[0]}
              <br />
              <span className="text-vert-600">{t.titre[1]}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">{t.sous}</p>
            <div className="mt-9">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex min-h-12 items-center rounded-full bg-vert-600 px-6 text-sm font-semibold text-white shadow-[0_14px_40px_-16px_rgba(15,133,75,0.8)] transition-colors hover:bg-vert-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vert-500"
              >
                {t.cta}
              </Link>
            </div>
          </div>

          {/* The hourglass, alone, with two tiny lines of text. */}
          <figure className="relative mx-auto flex w-full max-w-[15rem] flex-col items-center sm:max-w-[17rem] md:max-w-[19rem]">
            <div ref={support} className="w-full will-change-transform [transform-style:preserve-3d]">
            <button
              type="button"
              onClick={rendreMaintenant}
              aria-label={t.rendre}
              className={`block w-full rounded-[2rem] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-vert-500 ${
                phase === "perte" ? "cursor-pointer" : "cursor-default"
              }`}
            >
            <svg viewBox="0 0 200 320" className="w-full overflow-visible drop-shadow-[0_40px_50px_rgba(7,7,10,0.12)]" role="img" aria-label={t.titre.join(" ")}>
              <defs>
                <linearGradient id="sable" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={clair} />
                  <stop offset="1" stopColor={sombre} />
                </linearGradient>
                <clipPath id="interieur">
                  <path d={VERRE} />
                </clipPath>
                <filter id="lueur" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="1.6" result="flou" />
                  <feMerge>
                    <feMergeNode in="flou" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="halo" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="7" />
                </filter>
              </defs>
              {/* Sparks rising out of the hourglass */}
              <g filter="url(#lueur)">
                {etincelles.map((e, i) => (
                  <circle key={i} cx={e.x} cy={e.y} r={e.r} fill="#3fc37b" opacity={e.a} />
                ))}
              </g>
              <rect x="22" y="12" width="156" height="12" rx="4" fill="#e7e5e4" stroke="rgba(7,7,10,0.12)" />
              <rect x="22" y="296" width="156" height="12" rx="4" fill="#e7e5e4" stroke="rgba(7,7,10,0.12)" />
              <path d={VERRE} fill="rgba(7,7,10,0.025)" />
              <g clipPath="url(#interieur)">
                {/* Inner light of the green sand */}
                {braise > 0.02 && haut.d && (
                  <path d={haut.d} fill="#7fdca6" opacity={braise * 0.55} filter="url(#halo)" />
                )}
                {braise > 0.02 && bas.d && (
                  <path d={bas.d} fill="#7fdca6" opacity={braise * 0.55} filter="url(#halo)" />
                )}
                {haut.d && <path d={haut.d} fill="url(#sable)" />}
                {bas.d && <path d={bas.d} fill="url(#sable)" />}
                {grains.map((g, i) => (
                  <circle key={i} cx={g.x} cy={g.y} r={g.r} fill={clair} />
                ))}
              </g>
              <path d={VERRE} fill="none" stroke="rgba(7,7,10,0.35)" strokeWidth="1.2" />
              <path
                d={`M${CX - 52},40 Q${CX - 58},90 ${CX - 20},140`}
                fill="none"
                stroke="rgba(255,255,255,0.8)"
                strokeWidth="3"
                strokeLinecap="round"
                style={{ transform: "translateX(calc(var(--reflet, 0) * 14px))" }}
              />
            </svg>
            </button>
            </div>
            <figcaption className="mt-6 text-center font-mono text-[0.7rem] leading-relaxed tracking-wide">
              <span
                className="block text-sm font-semibold tabular-nums transition-colors duration-500"
                style={{ color: rendues ? "#0f854b" : "#8a857e" }}
              >
                {rendues ? "+" : "−"}
                {compteur} h {rendues ? t.rendu : t.perdu}
              </span>
              <span className={`block whitespace-nowrap ${rendues ? "text-vert-600" : "text-stone-400"}`}>
                {rendues ? "✓" : "·"} {tache.nom} · {rendues ? t.automatise : `${tache.h} h ${t.manuel}`}
              </span>
              <span
                aria-hidden
                className={`mt-1 block text-[0.62rem] text-stone-300 transition-opacity duration-500 ${
                  anime && phase === "perte" ? "opacity-100" : "opacity-0"
                }`}
              >
                ↑ {t.toucher}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Clients, as a banner scrolling under the hero. */}
      <section aria-label={t.confiance} className="border-y border-stone-200 bg-stone-50/70">
        <div className="mx-auto flex max-w-6xl items-center gap-8 px-5 py-6 sm:px-8">
          <p className="hidden shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-stone-500 sm:block">
            {t.confiance}
          </p>
          <div className="banderole relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
            <ul className="banderole-piste flex w-max items-center">
              {[0, 1, 2, 3].flatMap((tour) =>
                LOGOS_CLIENTS.map((l) => (
                  <li key={`${tour}-${l.nom}`} className="px-8 opacity-70 sm:px-10" aria-hidden={tour > 0}>
                    <img
                      src={l.src}
                      alt={tour > 0 ? "" : l.nom}
                      className={`h-auto max-w-none object-contain ${l.gris ? "max-h-14 grayscale contrast-125" : "max-h-8 brightness-0"}`}
                      style={{ width: Math.round(l.largeur * 0.7) }}
                    />
                  </li>
                )),
              )}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

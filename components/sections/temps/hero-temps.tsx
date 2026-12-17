"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LOGOS_CLIENTS } from "@/components/sections/ville/logos-clients";
import type { Locale } from "@/lib/i18n";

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
    exemple: "Exemple · une PME de 10 personnes, par semaine",
    perdu: "perdues",
    rendu: "rendues à l'équipe",
    automatise: "automatisé",
    manuel: "à la main",
    confiance: "Ils m'ont fait confiance",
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
    exemple: "Example · a 10-person company, per week",
    perdu: "lost",
    rendu: "given back to the team",
    automatise: "automated",
    manuel: "by hand",
    confiance: "They trusted me",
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
  const debut = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // No motion: show the result, hours given back.
      setTemps(DRAIN + BASCULE + REMONTE + 200);
      return;
    }
    let id = 0;
    const tic = (maintenant: number) => {
      if (debut.current === null) debut.current = maintenant;
      setTemps((maintenant - debut.current) % CYCLE);
      id = requestAnimationFrame(tic);
    };
    id = requestAnimationFrame(tic);
    return () => cancelAnimationFrame(id);
  }, []);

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

  /* Hours: lost while draining, given back while rising. */
  const total = t.taches.reduce((s, x) => s + x.h, 0);
  const heures = Math.round(p * total);
  const rendues = phase === "remonte" || phase === "tenue";
  const compteur = rendues ? total - heures : heures;

  return (
    <section className="relative isolate overflow-hidden bg-white">
      {/* Technical backdrop: a faint grid and a green glow behind the hourglass. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(rgba(7,7,10,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(7,7,10,0.06)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_60%_40%,black,transparent_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[8%] top-[18%] -z-10 size-[34rem] rounded-full bg-vert-300/25 blur-[120px] transition-opacity duration-700"
        style={{ opacity: 0.25 + braise * 0.75 }}
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-10 sm:px-8 md:grid-cols-[1.1fr_1fr] md:gap-8 md:min-h-[calc(100svh-4.5rem)] md:pb-24 md:pt-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-vert-600">
            {t.surtitre}
          </p>
          <h1 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-ink-950 sm:text-6xl">
            {t.titre[0]}
            <br />
            <span className="text-vert-600">
              {t.titre[1]}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">{t.sous}</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex min-h-12 items-center rounded-full bg-vert-600 px-6 text-sm font-semibold text-white shadow-[0_14px_40px_-16px_rgba(15,133,75,0.8)] transition-colors hover:bg-vert-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vert-500"
            >
              {t.cta}
            </Link>
          </div>

        </div>

        {/* The hourglass and the week it measures. */}
        <div className="relative mx-auto w-full max-w-md rounded-3xl md:col-start-2 md:row-span-2 md:row-start-1 border border-stone-200 bg-white/80 p-6 shadow-[0_30px_80px_-40px_rgba(7,7,10,0.35)] backdrop-blur-sm">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-stone-500">
            {t.exemple}
          </p>

          <div className="mt-4 grid grid-cols-[7.5rem_1fr] items-center gap-6 sm:grid-cols-[10.5rem_1fr]">
            <svg viewBox="0 0 200 320" className="w-full" role="img" aria-label={t.titre.join(" ")}>
              <defs>
                <linearGradient id="sable" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={clair} />
                  <stop offset="1" stopColor={sombre} />
                </linearGradient>
                <clipPath id="interieur">
                  <path d={VERRE} />
                </clipPath>
              </defs>
              {/* Frame */}
              <rect x="22" y="12" width="156" height="12" rx="4" fill="#e7e5e4" stroke="rgba(7,7,10,0.12)" />
              <rect x="22" y="296" width="156" height="12" rx="4" fill="#e7e5e4" stroke="rgba(7,7,10,0.12)" />
              <path d={VERRE} fill="rgba(7,7,10,0.025)" />
              <g clipPath="url(#interieur)">
                {haut.d && <path d={haut.d} fill="url(#sable)" />}
                {bas.d && <path d={bas.d} fill="url(#sable)" />}
                {grains.map((g, i) => (
                  <circle key={i} cx={g.x} cy={g.y} r={g.r} fill={clair} />
                ))}
              </g>
              <path d={VERRE} fill="none" stroke="rgba(7,7,10,0.35)" strokeWidth="1.4" />
              {/* Glass highlight */}
              <path
                d={`M${CX - 52},40 Q${CX - 58},90 ${CX - 20},140`}
                fill="none"
                stroke="rgba(255,255,255,0.7)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            <div>
              <p
                className="font-display text-5xl font-semibold tabular-nums tracking-tight transition-colors duration-500"
                style={{ color: rendues ? "#0f854b" : "#8a857e" }}
              >
                {rendues ? "+" : "−"}
                {compteur} h
              </p>
              <p className="mt-1 text-sm text-stone-500">{rendues ? t.rendu : t.perdu}</p>
            </div>
          </div>

          <ul className="mt-6 space-y-2 font-mono text-[0.78rem]">
            {t.taches.map((tache, i) => {
              const seuil = (i + 0.6) / t.taches.length;
              const perdue = phase === "perte" ? p >= seuil : true;
              const faite = rendues && p <= 1 - seuil + 0.05;
              return (
                <li
                  key={tache.nom}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2 transition-colors duration-500 ${
                    faite
                      ? "border-vert-300 bg-vert-50 text-vert-700"
                      : perdue
                        ? "border-stone-200 bg-stone-50 text-stone-700"
                        : "border-stone-100 text-stone-400"
                  }`}
                >
                  <span>
                    {faite ? "✓ " : "· "}
                    {tache.nom}
                  </span>
                  <span className="tabular-nums">
                    {faite ? t.automatise : perdue ? `${tache.h} h ${t.manuel}` : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

      <div className="md:col-start-1 md:row-start-2 md:-mt-4">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-stone-500">
            {t.confiance}
          </p>
          <ul className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-4">
            {LOGOS_CLIENTS.map((l) => (
              <li key={l.nom} className="opacity-70 grayscale transition-opacity hover:opacity-100">
                <img
                  src={l.src}
                  alt={l.nom}
                  className="h-auto max-h-7 object-contain brightness-0"
                  style={{ width: Math.round(l.largeur * 0.62) }}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

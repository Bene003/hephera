"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { Entete } from "./ui-temps";

/**
 * "How many hours do you really lose?": three sliders, numbers that roll to their new value,
 * and the year drawn as full-time weeks that turn from grey (lost) to green (recoverable).
 */

const SEMAINES_TRAVAILLEES = 46;
const SEMAINE_TEMPS_PLEIN = 37.5;
const PART_AUTOMATISABLE = 0.5;
const CASES_MAX = 104;

const TEXTES = {
  fr: {
    surtitre: "Le calcul",
    titre: "Combien d'heures perdez-vous vraiment ?",
    intro: "Trois curseurs, et vous avez votre chiffre.",
    personnes: "Personnes concernées",
    heures: "Heures par semaine, par personne, sur des tâches répétitives",
    taux: "Coût horaire moyen",
    perdues: "heures perdues par an",
    cout: "coûtées par an",
    recuperables: "heures récupérables",
    postes: "soit l'équivalent de",
    poste: (n: number) => (n >= 2 ? "postes à temps plein" : "poste à temps plein"),
    caseLegende: (n: number) =>
      n === 1 ? "1 carré = 1 semaine de travail à temps plein" : `1 carré = ${n} semaines de travail à temps plein`,
    perdu: "perdu",
    recuperable: "récupérable",
    hypothese:
      "Estimation : 46 semaines travaillées par an, et la moitié de ces tâches automatisable. On affine ensemble pendant l'appel.",
    cta: "Récupérer ces heures",
    unite: "h",
  },
  en: {
    surtitre: "The math",
    titre: "How many hours are you really losing?",
    intro: "Three sliders, and you have your number.",
    personnes: "People involved",
    heures: "Hours per week, per person, on repetitive tasks",
    taux: "Average hourly cost",
    perdues: "hours lost per year",
    cout: "spent per year",
    recuperables: "hours you can get back",
    postes: "that is",
    poste: (n: number) => (n >= 2 ? "full-time positions" : "full-time position"),
    caseLegende: (n: number) =>
      n === 1 ? "1 square = 1 full-time work week" : `1 square = ${n} full-time work weeks`,
    perdu: "lost",
    recuperable: "recoverable",
    hypothese:
      "Estimate: 46 working weeks a year, and half of these tasks automatable. We refine it together on the call.",
    cta: "Get these hours back",
    unite: "h",
  },
} as const;

/** A number that rolls to its new value instead of jumping. */
function useRoule(cible: number) {
  const [valeur, setValeur] = useState(cible);
  const actuelle = useRef(cible);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => {
        actuelle.current = cible;
        setValeur(cible);
      });
      return () => cancelAnimationFrame(id);
    }
    const depart = actuelle.current;
    const debut = performance.now();
    let id = 0;
    const tic = (maintenant: number) => {
      const k = Math.min(1, (maintenant - debut) / 550);
      const v = depart + (cible - depart) * (1 - Math.pow(1 - k, 3));
      actuelle.current = v;
      setValeur(v);
      if (k < 1) id = requestAnimationFrame(tic);
    };
    id = requestAnimationFrame(tic);
    return () => cancelAnimationFrame(id);
  }, [cible]);
  return valeur;
}

function Curseur({
  id,
  label,
  valeur,
  min,
  max,
  pas = 1,
  affiche,
  onChange,
}: {
  id: string;
  label: string;
  valeur: number;
  min: number;
  max: number;
  pas?: number;
  affiche: string;
  onChange: (v: number) => void;
}) {
  const p = ((valeur - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm leading-snug text-stone-600">
          {label}
        </label>
        <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-vert-700">{affiche}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={pas}
        value={valeur}
        aria-valuetext={affiche}
        onChange={(e) => onChange(Number(e.target.value))}
        className="curseur mt-3"
        style={{ "--p": `${p}%` } as React.CSSProperties}
      />
    </div>
  );
}

export function SectionCalculateur({ locale }: { locale: Locale }) {
  const t = TEXTES[locale];
  const [personnes, setPersonnes] = useState(8);
  const [heures, setHeures] = useState(5);
  const [taux, setTaux] = useState(45);

  const nombre = new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", { maximumFractionDigits: 0 });
  const decimal = new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", { maximumFractionDigits: 1 });
  const argent = new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  });

  const heuresAn = personnes * heures * SEMAINES_TRAVAILLEES;
  const coutAn = heuresAn * taux;
  const recup = heuresAn * PART_AUTOMATISABLE;
  const postes = recup / (SEMAINE_TEMPS_PLEIN * SEMAINES_TRAVAILLEES);

  const vHeures = useRoule(heuresAn);
  const vCout = useRoule(coutAn);
  const vRecup = useRoule(recup);
  const vPostes = useRoule(postes);

  /* The year as full-time weeks: grey squares lost, the recoverable share in green. */
  const semaines = heuresAn / SEMAINE_TEMPS_PLEIN;
  const echelle = Math.max(1, Math.ceil(semaines / CASES_MAX));
  const cases = Math.max(1, Math.round(semaines / echelle));
  const vertes = Math.round(cases * PART_AUTOMATISABLE);

  return (
    <section id="calcul" className="scroll-mt-20 border-y border-stone-200 bg-stone-50/70 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Entete surtitre={t.surtitre} titre={t.titre} />
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-600">{t.intro}</p>

        <div className="mt-12 grid gap-8 rounded-[2rem] border border-stone-200 bg-white p-6 shadow-[0_40px_90px_-60px_rgba(7,7,10,0.4)] sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <div className="flex flex-col gap-8">
            <Curseur
              id="calc-personnes"
              label={t.personnes}
              valeur={personnes}
              min={1}
              max={50}
              affiche={String(personnes)}
              onChange={setPersonnes}
            />
            <Curseur
              id="calc-heures"
              label={t.heures}
              valeur={heures}
              min={1}
              max={20}
              affiche={`${heures} ${t.unite}`}
              onChange={setHeures}
            />
            <Curseur
              id="calc-taux"
              label={t.taux}
              valeur={taux}
              min={20}
              max={150}
              pas={5}
              affiche={argent.format(taux)}
              onChange={setTaux}
            />
            <p className="mt-auto font-mono text-[0.7rem] leading-relaxed text-stone-400">{t.hypothese}</p>
          </div>

          <div>
            {/* Final values only, so screen readers are not flooded while the numbers roll */}
            <p className="sr-only" aria-live="polite">
              {nombre.format(heuresAn)} {t.perdues}, {argent.format(coutAn)} {t.cout}, {nombre.format(recup)} {t.recuperables}.
            </p>
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <div>
                <p className="font-display text-[1.75rem] font-semibold tabular-nums tracking-tight text-stone-500 sm:text-5xl">
                  {nombre.format(vHeures)}
                </p>
                <p className="mt-1 text-sm text-stone-500">{t.perdues}</p>
              </div>
              <div>
                <p className="font-display text-[1.75rem] font-semibold tabular-nums tracking-tight text-stone-500 sm:text-5xl">
                  {argent.format(vCout)}
                </p>
                <p className="mt-1 text-sm text-stone-500">{t.cout}</p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-vert-50 p-5">
              <p className="font-display text-4xl font-semibold tabular-nums tracking-tight text-vert-700 sm:text-5xl">
                {nombre.format(vRecup)} {t.unite}
              </p>
              <p className="mt-1 text-sm text-vert-700">
                {t.recuperables} · {t.postes} {decimal.format(vPostes)} {t.poste(Math.round(vPostes * 10) / 10)}
              </p>
            </div>

            {/* The year, in weeks */}
            <div className="mt-6" aria-hidden>
              <div className="grid grid-cols-13 gap-1 sm:grid-cols-26">
                {Array.from({ length: cases }, (_, i) => (
                  <span
                    key={i}
                    className="case-semaine aspect-square rounded-[3px] transition-colors duration-500"
                    style={{
                      backgroundColor: i < vertes ? "#17a45d" : "#d6d3d1",
                      transitionDelay: `${(i % 26) * 12}ms`,
                      animationDelay: `${(i % 26) * 10}ms`,
                    }}
                  />
                ))}
              </div>
              <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.68rem] text-stone-500">
                <span>{t.caseLegende(echelle)}</span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-[2px] bg-stone-300" /> {t.perdu}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-[2px] bg-vert-500" /> {t.recuperable}
                </span>
              </p>
            </div>

            <div className="mt-8">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex min-h-12 items-center rounded-full bg-vert-600 px-6 text-sm font-semibold text-white shadow-[0_14px_40px_-16px_rgba(15,133,75,0.8)] transition-colors hover:bg-vert-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vert-500"
              >
                {t.cta} →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

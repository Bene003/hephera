"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { Entete } from "./ui-temps";

/**
 * "Watch an agent work": a scripted run, streamed line by line like a real agent log, that stops
 * before anything leaves and waits for the visitor's approval. Fictional data, clearly labelled.
 * The whole run is a pure function of one "effective time", so it can pause on the approval.
 */

type Ligne =
  | { genre: "commande"; texte: string }
  | { genre: "outil"; texte: string; resultat: string }
  | { genre: "pense"; texte: string }
  | { genre: "brouillon"; texte: string }
  | { genre: "attente"; texte: string; valide: string }
  | { genre: "fin"; texte: string };

type Metrique = { label: string; valeur: number; duree?: boolean; ligne: number };

type Scenario = {
  onglet: string;
  fichier: string;
  lignes: Ligne[];
  metriques: Metrique[];
  apercu: { a: string; objet: string; corps: string };
};

const TEXTES: Record<
  Locale,
  {
    surtitre: string;
    titre: string;
    intro: string;
    demo: string;
    attente: string;
    valider: string;
    envoye: string;
    rejouer: string;
    a: string;
    objet: string;
    apercuVide: string;
    resume: string;
    scenarios: Scenario[];
  }
> = {
  fr: {
    surtitre: "Démonstration",
    titre: "Regardez un agent travailler.",
    intro: "Choisissez une tâche. L'agent la fait devant vous, puis il attend votre feu vert avant d'envoyer quoi que ce soit.",
    demo: "démo · données fictives",
    attente: "En attente de votre validation",
    valider: "Valider et envoyer",
    envoye: "Envoyé",
    rejouer: "Rejouer",
    a: "À",
    objet: "Objet",
    apercuVide: "L'aperçu apparaît ici dès que l'agent a préparé quelque chose.",
    resume: "Déroulé de la démonstration :",
    scenarios: [
      {
        onglet: "Relances clients",
        fichier: "agents/relances.ts",
        lignes: [
          { genre: "commande", texte: "agent relances --depuis 7j" },
          { genre: "outil", texte: 'courriel.chercher({ sans_reponse: "7 jours" })', resultat: "48 fils analysés" },
          { genre: "outil", texte: 'crm.croiser(fils, "clients actifs")', resultat: "12 clients à relancer" },
          { genre: "pense", texte: "rédaction des relances, une par client, ton poli" },
          { genre: "brouillon", texte: "12 brouillons prêts" },
          { genre: "attente", texte: "en attente de votre validation", valide: "validé par vous" },
          { genre: "fin", texte: "12 relances envoyées · 1 h 40 rendues à l'équipe" },
        ],
        metriques: [
          { label: "Courriels lus", valeur: 48, ligne: 1 },
          { label: "Relances prêtes", valeur: 12, ligne: 4 },
          { label: "Temps rendu", valeur: 100, duree: true, ligne: 6 },
        ],
        apercu: {
          a: "Marie Tremblay",
          objet: "Suite à notre devis",
          corps:
            "Bonjour Marie, je reviens vers vous au sujet du devis envoyé la semaine dernière. Avez-vous eu le temps d'y jeter un œil ? Je reste disponible pour en parler.",
        },
      },
      {
        onglet: "Factures",
        fichier: "agents/factures.ts",
        lignes: [
          { genre: "commande", texte: "agent factures --semaine" },
          { genre: "outil", texte: 'ventes.lire({ semaine: "en cours" })', resultat: "27 ventes" },
          { genre: "outil", texte: "factures.creer(ventes)", resultat: "27 factures, 0 faute de frappe" },
          { genre: "outil", texte: "paiements.verifier()", resultat: "4 factures impayées" },
          { genre: "brouillon", texte: "4 rappels de paiement préparés" },
          { genre: "attente", texte: "en attente de votre validation", valide: "validé par vous" },
          { genre: "fin", texte: "27 factures et 4 rappels envoyés · 3 h 15 rendues" },
        ],
        metriques: [
          { label: "Factures créées", valeur: 27, ligne: 2 },
          { label: "Rappels prêts", valeur: 4, ligne: 4 },
          { label: "Temps rendu", valeur: 195, duree: true, ligne: 6 },
        ],
        apercu: {
          a: "Atelier Gagnon",
          objet: "Facture 1042 · petit rappel",
          corps:
            "Bonjour, sauf erreur de notre part, la facture 1042 du 2 décembre est toujours ouverte. Vous la trouverez ci-jointe. Merci et bonne journée !",
        },
      },
      {
        onglet: "Rapport du lundi",
        fichier: "agents/rapport.ts",
        lignes: [
          { genre: "commande", texte: "agent rapport --lundi 08:00" },
          { genre: "outil", texte: "sources.lire([ventes, crm, site])", resultat: "3 sources à jour" },
          { genre: "outil", texte: "ia.analyser({ comparer: \"semaine passée\" })", resultat: "2 points d'attention" },
          { genre: "pense", texte: "rédaction du rapport, une page, trois graphiques" },
          { genre: "brouillon", texte: "rapport prêt pour l'équipe" },
          { genre: "attente", texte: "en attente de votre validation", valide: "validé par vous" },
          { genre: "fin", texte: "rapport envoyé à 9 personnes · 2 h 30 rendues" },
        ],
        metriques: [
          { label: "Sources lues", valeur: 3, ligne: 1 },
          { label: "Points d'attention", valeur: 2, ligne: 2 },
          { label: "Temps rendu", valeur: 150, duree: true, ligne: 6 },
        ],
        apercu: {
          a: "Toute l'équipe",
          objet: "Rapport de la semaine 51",
          corps:
            "Ventes en hausse de 8 % sur la semaine. À surveiller : deux devis importants sans réponse, et le stock d'un produit phare qui baisse vite.",
        },
      },
    ],
  },
  en: {
    surtitre: "Demo",
    titre: "Watch an agent work.",
    intro: "Pick a task. The agent does it in front of you, then waits for your go-ahead before sending anything.",
    demo: "demo · fictional data",
    attente: "Waiting for your approval",
    valider: "Approve and send",
    envoye: "Sent",
    rejouer: "Replay",
    a: "To",
    objet: "Subject",
    apercuVide: "The preview shows up here as soon as the agent has prepared something.",
    resume: "What the demo shows:",
    scenarios: [
      {
        onglet: "Client follow-ups",
        fichier: "agents/follow-ups.ts",
        lignes: [
          { genre: "commande", texte: "agent follow-ups --since 7d" },
          { genre: "outil", texte: 'email.search({ unanswered: "7 days" })', resultat: "48 threads analysed" },
          { genre: "outil", texte: 'crm.match(threads, "active clients")', resultat: "12 clients to follow up" },
          { genre: "pense", texte: "writing the follow-ups, one per client, polite tone" },
          { genre: "brouillon", texte: "12 drafts ready" },
          { genre: "attente", texte: "waiting for your approval", valide: "approved by you" },
          { genre: "fin", texte: "12 follow-ups sent · 1h 40m given back to the team" },
        ],
        metriques: [
          { label: "Emails read", valeur: 48, ligne: 1 },
          { label: "Follow-ups ready", valeur: 12, ligne: 4 },
          { label: "Time given back", valeur: 100, duree: true, ligne: 6 },
        ],
        apercu: {
          a: "Marie Tremblay",
          objet: "About our quote",
          corps:
            "Hi Marie, I'm following up on the quote we sent last week. Have you had a chance to look at it? Happy to talk it through whenever suits you.",
        },
      },
      {
        onglet: "Invoices",
        fichier: "agents/invoices.ts",
        lignes: [
          { genre: "commande", texte: "agent invoices --week" },
          { genre: "outil", texte: 'sales.read({ week: "current" })', resultat: "27 sales" },
          { genre: "outil", texte: "invoices.create(sales)", resultat: "27 invoices, 0 typos" },
          { genre: "outil", texte: "payments.check()", resultat: "4 unpaid invoices" },
          { genre: "brouillon", texte: "4 payment reminders prepared" },
          { genre: "attente", texte: "waiting for your approval", valide: "approved by you" },
          { genre: "fin", texte: "27 invoices and 4 reminders sent · 3h 15m given back" },
        ],
        metriques: [
          { label: "Invoices created", valeur: 27, ligne: 2 },
          { label: "Reminders ready", valeur: 4, ligne: 4 },
          { label: "Time given back", valeur: 195, duree: true, ligne: 6 },
        ],
        apercu: {
          a: "Gagnon Workshop",
          objet: "Invoice 1042 · friendly reminder",
          corps:
            "Hello, unless we're mistaken, invoice 1042 from December 2 is still open. You'll find it attached. Thank you and have a great day!",
        },
      },
      {
        onglet: "Monday report",
        fichier: "agents/report.ts",
        lignes: [
          { genre: "commande", texte: "agent report --monday 08:00" },
          { genre: "outil", texte: "sources.read([sales, crm, site])", resultat: "3 sources up to date" },
          { genre: "outil", texte: 'ai.analyse({ compare: "last week" })', resultat: "2 watch points" },
          { genre: "pense", texte: "writing the report, one page, three charts" },
          { genre: "brouillon", texte: "report ready for the team" },
          { genre: "attente", texte: "waiting for your approval", valide: "approved by you" },
          { genre: "fin", texte: "report sent to 9 people · 2h 30m given back" },
        ],
        metriques: [
          { label: "Sources read", valeur: 3, ligne: 1 },
          { label: "Watch points", valeur: 2, ligne: 2 },
          { label: "Time given back", valeur: 150, duree: true, ligne: 6 },
        ],
        apercu: {
          a: "The whole team",
          objet: "Week 51 report",
          corps:
            "Sales up 8% this week. To watch: two large quotes still unanswered, and stock of a best-seller dropping fast.",
        },
      },
    ],
  },
};

/* Timing, in ms */
const PAR_CARACTERE = 22;
const ATTENTE_OUTIL = 650;
const ATTENTE_PENSE = 900;
const ENTRE_LIGNES = 220;
const TOURNE = "⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏";

type Plan = { debut: number; frappe: number; fin: number }[];

function planifier(lignes: Ligne[]) {
  const plan: Plan = [];
  let t = 350;
  let pause = 0;
  for (const l of lignes) {
    const frappe = l.texte.length * PAR_CARACTERE;
    const extra = l.genre === "outil" ? ATTENTE_OUTIL : l.genre === "pense" ? ATTENTE_PENSE : 0;
    plan.push({ debut: t, frappe, fin: t + frappe + extra });
    if (l.genre === "attente") pause = t + frappe;
    t += frappe + extra + ENTRE_LIGNES;
  }
  return { plan, pause, total: t };
}

/* A tiny syntax colouring for the tool calls: method names, strings, the rest. */
function Code({ texte }: { texte: string }) {
  const morceaux = texte.split(/("[^"]*")/g);
  return (
    <>
      {morceaux.map((m, i) =>
        m.startsWith('"') ? (
          <span key={i} className="text-amber-200">
            {m}
          </span>
        ) : (
          <span key={i}>
            {m.split(/(\b[a-z_]+\.[a-z_]+(?=\())/gi).map((n, j) =>
              /^[a-z_]+\.[a-z_]+$/i.test(n) ? (
                <span key={j} className="text-vert-300">
                  {n}
                </span>
              ) : (
                <span key={j} className="text-stone-300">
                  {n}
                </span>
              ),
            )}
          </span>
        ),
      )}
    </>
  );
}

function formaterDuree(minutes: number, locale: Locale) {
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  const mm = String(m).padStart(2, "0");
  return locale === "fr" ? `${h} h ${mm}` : `${h}h ${mm}m`;
}

export function SectionConsoleAgent({ locale }: { locale: Locale }) {
  const t = TEXTES[locale];
  const [choix, setChoix] = useState(0);
  const [e, setE] = useState(0); // effective time of the run
  const [lance, setLance] = useState(false);
  const [valide, setValide] = useState(false);
  const [tirage, setTirage] = useState(0); // bumps on every launch, even of the same task
  const [reduit] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const horloge = useRef({ lancement: 0, validation: 0 });
  const boucle = useRef(0);
  const racine = useRef<HTMLDivElement>(null);

  const scenario = t.scenarios[choix];
  const { plan, pause, total } = useMemo(() => planifier(scenario.lignes), [scenario]);

  const tourner = useCallback(
    (validation: boolean) => {
      cancelAnimationFrame(boucle.current);
      const tic = (maintenant: number) => {
        const h = horloge.current;
        const v = validation ? pause + (maintenant - h.validation) : Math.min(maintenant - h.lancement, pause);
        setE(v);
        const fini = validation ? v >= total : v >= pause;
        if (!fini) boucle.current = requestAnimationFrame(tic);
      };
      boucle.current = requestAnimationFrame(tic);
    },
    [pause, total],
  );

  const lancer = useCallback(
    (index: number) => {
      setChoix(index);
      setValide(false);
      setLance(true);
      setTirage((n) => n + 1);
      if (reduit) {
        // Still run, but show each stage at once.
        setE(planifier(t.scenarios[index].lignes).pause);
        return;
      }
      setE(0);
      horloge.current.lancement = performance.now();
    },
    [t.scenarios, reduit],
  );

  /* Run the clock: up to the approval, then (once approved) to the end. */
  useEffect(() => {
    if (!lance || reduit) return;
    tourner(valide);
    return () => cancelAnimationFrame(boucle.current);
  }, [lance, valide, tirage, tourner, reduit]);

  /* First run starts by itself when the console scrolls into view. */
  useEffect(() => {
    const el = racine.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entree]) => {
        if (entree?.isIntersecting) {
          obs.disconnect();
          lancer(0);
        }
      },
      { threshold: 0.35 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [lancer]);

  const valider = () => {
    horloge.current.validation = performance.now();
    setValide(true);
    if (reduit) setE(total);
  };

  const enAttente = lance && !valide && e >= pause;
  const termine = valide && e >= total;

  /* Where each line stands at time e */
  const visibles = scenario.lignes.map((l, i) => {
    const p = plan[i];
    if (!lance || e < p.debut) return null;
    const tapes = Math.min(l.texte.length, Math.floor((e - p.debut) / PAR_CARACTERE));
    const tape = tapes >= l.texte.length;
    const fait = e >= p.fin;
    return { l, i, tapes, tape, fait };
  });
  const enCours = visibles.findLastIndex((v) => v !== null);

  const indexBrouillon = scenario.lignes.findIndex((l) => l.genre === "brouillon");
  const debutApercu = plan[indexBrouillon]?.debut ?? Infinity;
  const apercuVisible = lance && e >= debutApercu;
  /* The draft types itself so that it is complete when the agent asks for approval. */
  const msParCaractere = Math.max(4, (pause - debutApercu - 200) / scenario.apercu.corps.length);
  const corpsTape = reduit
    ? scenario.apercu.corps.length
    : Math.min(scenario.apercu.corps.length, Math.max(0, Math.floor((e - debutApercu) / msParCaractere)));

  return (
    <section className="border-y border-stone-200 bg-stone-50/70 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Entete surtitre={t.surtitre} titre={t.titre} />
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-600">{t.intro}</p>

        {/* Task picker */}
        <div className="mt-10 flex flex-wrap gap-2">
          {t.scenarios.map((sc, i) => (
            <button
              key={sc.onglet}
              type="button"
              aria-pressed={choix === i}
              onClick={() => lancer(i)}
              className={`min-h-10 rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vert-500 ${
                choix === i
                  ? "bg-ink-950 text-white"
                  : "border border-stone-200 bg-white text-stone-600 hover:border-vert-400 hover:text-ink-950"
              }`}
            >
              {sc.onglet}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          {/* The console */}
          <div
            ref={racine}
            className="overflow-hidden rounded-3xl border border-ink-800 bg-ink-950 shadow-[0_40px_80px_-40px_rgba(7,7,10,0.6)]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-3.5">
              <span className="flex gap-1.5" aria-hidden>
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
              </span>
              <span className="hidden font-mono text-xs text-stone-400 sm:inline">{scenario.fichier}</span>
              <span className="ml-auto whitespace-nowrap rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-stone-400">
                {t.demo}
              </span>
            </div>

            <div aria-hidden className="h-[23rem] overflow-hidden px-5 py-5 font-mono text-[0.76rem] leading-relaxed sm:h-[20rem] sm:text-[0.8rem]">
              {!lance && (
                <p className="text-stone-500">
                  <span className="text-vert-400">›</span> <span className="console-curseur">▍</span>
                </p>
              )}
              {visibles.map((v) => {
                if (!v) return null;
                const { l, i, tapes, tape, fait } = v;
                const texte = l.texte.slice(0, tapes);
                const curseur = i === enCours && !tape ? <span className="console-curseur text-vert-400">▍</span> : null;
                const tour = TOURNE[Math.floor(e / 80) % TOURNE.length];
                switch (l.genre) {
                  case "commande":
                    return (
                      <p key={i} className="text-white">
                        <span className="text-vert-400">›</span> {texte}
                        {curseur}
                      </p>
                    );
                  case "outil":
                    return (
                      <div key={i} className="mt-2">
                        <p>
                          <span className="text-vert-400">→</span> <Code texte={texte} />
                          {curseur}
                        </p>
                        {tape && (
                          <p className="pl-4 text-stone-400">
                            {fait ? (
                              <>
                                <span className="text-vert-400">✓</span> {l.resultat}
                              </>
                            ) : (
                              <span className="text-stone-500">{tour}</span>
                            )}
                          </p>
                        )}
                      </div>
                    );
                  case "pense":
                    return (
                      <p key={i} className="mt-2 text-stone-400">
                        <span className="text-stone-500">{fait ? "✓" : tape ? tour : "…"}</span> {texte}
                        {curseur}
                      </p>
                    );
                  case "brouillon":
                    return (
                      <p key={i} className="mt-2 text-amber-200">
                        ✎ {texte}
                        {curseur}
                      </p>
                    );
                  case "attente":
                    return (
                      <p key={i} className={`mt-2 ${valide ? "text-vert-300" : "text-amber-300"}`}>
                        {valide ? "✓" : <span className="console-pulse inline-block">⏸</span>} {valide ? l.valide : texte}
                        {curseur}
                      </p>
                    );
                  case "fin":
                    return (
                      <p key={i} className="mt-3 font-semibold text-vert-300">
                        ✓ {texte}
                        {curseur}
                      </p>
                    );
                }
              })}
            </div>
          </div>

          {/* What the run produces */}
          <div className="flex flex-col gap-4">
            <dl className="grid grid-cols-3 gap-3">
              {scenario.metriques.map((m) => {
                const p = plan[m.ligne];
                const k = !lance || e < p.debut ? 0 : Math.min(1, (e - p.debut) / Math.max(400, p.fin - p.debut));
                const v = m.valeur * (1 - Math.pow(1 - k, 3));
                return (
                  <div key={m.label} className="rounded-2xl border border-stone-200 bg-white p-4">
                    <dt className="font-mono text-[0.6rem] uppercase leading-tight tracking-[0.12em] text-stone-500">{m.label}</dt>
                    <dd className={`mt-2 font-display text-xl font-semibold tabular-nums sm:text-2xl ${m.duree ? "text-vert-600" : "text-ink-950"}`}>
                      {m.duree ? formaterDuree(v, locale) : Math.round(v)}
                    </dd>
                  </div>
                );
              })}
            </dl>

            <article className="flex flex-1 flex-col rounded-2xl border border-stone-200 bg-white p-5">
              {apercuVisible ? (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-[0.68rem] text-stone-500">
                      {t.a} : <span className="text-ink-950">{scenario.apercu.a}</span>
                    </p>
                    {termine ? (
                      <span className="rounded-full bg-vert-50 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-vert-700">
                        ✓ {t.envoye}
                      </span>
                    ) : enAttente ? (
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-amber-700">
                        {t.attente}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 font-mono text-[0.68rem] text-stone-500">
                    {t.objet} : <span className="text-ink-950">{scenario.apercu.objet}</span>
                  </p>
                  <p className="mt-4 min-h-[5.5rem] flex-1 text-[0.92rem] leading-relaxed text-stone-700">
                    {scenario.apercu.corps.slice(0, corpsTape)}
                    {corpsTape < scenario.apercu.corps.length && <span className="console-curseur text-vert-500">▍</span>}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    {!valide && (
                      <button
                        type="button"
                        onClick={valider}
                        disabled={!enAttente}
                        className={`inline-flex min-h-11 items-center rounded-full bg-vert-600 px-5 text-sm font-semibold text-white transition-all hover:bg-vert-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vert-500 disabled:cursor-not-allowed disabled:opacity-40 ${
                          enAttente ? "console-appel" : ""
                        }`}
                      >
                        {t.valider}
                      </button>
                    )}
                    {termine && (
                      <button
                        type="button"
                        onClick={() => lancer(choix)}
                        className="inline-flex min-h-11 items-center rounded-full border border-stone-200 px-5 text-sm font-medium text-stone-600 transition-colors hover:border-vert-400 hover:text-ink-950"
                      >
                        ↻ {t.rejouer}
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <p className="m-auto max-w-xs text-center font-mono text-xs leading-relaxed text-stone-400">{t.apercuVide}</p>
              )}
            </article>
          </div>
        </div>

        {/* The same run, for screen readers */}
        <div className="sr-only">
          <p>{t.resume}</p>
          <ol>
            {scenario.lignes.map((l, i) => (
              <li key={i}>
                {l.texte}
                {l.genre === "outil" ? ` : ${l.resultat}` : ""}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { CONTACT_EMAIL, type Locale } from "@/lib/i18n";

/**
 * The rest of the "time" home page, under the hourglass hero: what gets automated, how it goes,
 * what is already built, questions, and the last call to book. White page, green accent, mono
 * details for the technical feel.
 */

const TEXTES = {
  fr: {
    auto: {
      surtitre: "Ce que je confie aux machines",
      titre: "Les tâches qui reviennent chaque semaine. Pas votre métier.",
      cartes: [
        {
          titre: "Relances et suivi client",
          texte:
            "Un agent lit vos courriels, repère qui n'a pas répondu et prépare la relance. Vous relisez, vous validez d'un clic.",
          flux: ["courriel", "agent IA", "brouillon", "vous ✓"],
        },
        {
          titre: "Saisie et copier-coller",
          texte:
            "Factures, formulaires, CRM, tableurs : les données passent d'un outil à l'autre toutes seules, sans faute de frappe.",
          flux: ["formulaire", "automatisation", "CRM", "tableur"],
        },
        {
          titre: "Rapports et tableaux de bord",
          texte:
            "Le lundi, le rapport est prêt avant votre café : chiffres, écarts et points d'attention, rédigés à partir de vos données.",
          flux: ["vos données", "agent IA", "rapport", "lundi 8 h"],
        },
      ],
      note: "Règle simple : si quelqu'un le fait à la main chaque semaine, ça s'automatise sûrement.",
    },
    methode: {
      surtitre: "Comment ça se passe",
      titre: "Trois étapes, et vous gardez la main.",
      etapes: [
        {
          titre: "Un appel de 20 minutes",
          texte: "On liste ce qui prend du temps à votre équipe. Gratuit et sans engagement.",
        },
        {
          titre: "Le diagnostic",
          texte:
            "Je chiffre les heures perdues tâche par tâche. Je vous dis ce qui vaut la peine d'être automatisé, et ce qui ne le vaut pas.",
        },
        {
          titre: "La mise en place",
          texte:
            "Je construis, je teste sur vos vraies données et je forme l'équipe. Les actions sensibles passent toujours par une validation humaine.",
        },
      ],
    },
    preuves: {
      surtitre: "Déjà en production",
      titre: "Je ne vends pas l'IA. Je m'en sers tous les jours.",
      cartes: [
        {
          nom: "Ruby",
          type: "Agent IA",
          texte:
            "Mon assistante IA. Elle trie mes courriels, tient mon agenda, résume mes réunions et prospecte avec moi sur LinkedIn.",
        },
        {
          nom: "Minotions",
          type: "Produit",
          texte:
            "L'adresse d'un site devient une publicité animée aux couleurs de la marque, sans monteur ni agence.",
        },
        {
          nom: "Superflux",
          type: "Client",
          texte:
            "Site bilingue français et anglais pour une agence de marketing B2B, pensé pour attirer des clients.",
        },
      ],
    },
    faq: {
      surtitre: "Questions fréquentes",
      titre: "Avant de réserver",
      items: [
        {
          q: "Faut-il changer nos outils ?",
          r: "Non. Je branche les automatisations sur ce que vous utilisez déjà : courriel, CRM, tableurs, logiciel de facturation.",
        },
        {
          q: "Nos données sont-elles en sécurité ?",
          r: "Vos accès restent chez vous, chaque automatisation n'a que les droits dont elle a besoin, et tout est documenté. Je travaille dans le respect de la Loi 25.",
        },
        {
          q: "Et si l'agent se trompe ?",
          r: "Tout ce qui part vers un client ou touche à l'argent passe par une validation humaine. L'agent prépare, vous décidez.",
        },
        {
          q: "Combien de temps avant de voir la différence ?",
          r: "Une première automatisation tourne souvent en quelques semaines. On commence par la tâche qui vous coûte le plus d'heures.",
        },
      ],
    },
    fin: {
      titre: "Combien d'heures votre équipe perd-elle cette semaine ?",
      texte: "Vingt minutes pour le savoir, et repartir avec les trois tâches à automatiser en premier.",
      cta: "Réserver un appel de 20 min",
      ou: "ou écrivez-moi à",
    },
    pied: {
      phrase: "Automatisation, agents IA et intégrations pour les entreprises qui veulent récupérer leur temps.",
      liens: [
        { ancre: "#automatisations", label: "Automatisations" },
        { ancre: "#methode", label: "Méthode" },
        { ancre: "#preuves", label: "Réalisations" },
        { ancre: "#faq", label: "FAQ" },
      ],
      contact: "Contact",
      lieu: "Montréal, Québec",
      droits: "Tous droits réservés.",
    },
  },
  en: {
    auto: {
      surtitre: "What I hand over to machines",
      titre: "The tasks that come back every week. Not your craft.",
      cartes: [
        {
          titre: "Follow-ups and client care",
          texte:
            "An agent reads your emails, spots who hasn't answered and drafts the follow-up. You review and approve in one click.",
          flux: ["email", "AI agent", "draft", "you ✓"],
        },
        {
          titre: "Data entry and copy-paste",
          texte:
            "Invoices, forms, CRM, spreadsheets: data moves from one tool to the next on its own, without typos.",
          flux: ["form", "automation", "CRM", "sheet"],
        },
        {
          titre: "Reports and dashboards",
          texte:
            "On Monday the report is ready before your coffee: numbers, gaps and watch points, written from your data.",
          flux: ["your data", "AI agent", "report", "Mon 8 am"],
        },
      ],
      note: "Simple rule: if someone does it by hand every week, it can most likely be automated.",
    },
    methode: {
      surtitre: "How it works",
      titre: "Three steps, and you stay in control.",
      etapes: [
        {
          titre: "A 20-minute call",
          texte: "We list what eats your team's time. Free, no commitment.",
        },
        {
          titre: "The diagnosis",
          texte:
            "I put a number on the hours lost, task by task. I tell you what is worth automating, and what is not.",
        },
        {
          titre: "The build",
          texte:
            "I build, test on your real data and train the team. Sensitive actions always go through a human check.",
        },
      ],
    },
    preuves: {
      surtitre: "Already running",
      titre: "I don't sell AI. I use it every day.",
      cartes: [
        {
          nom: "Ruby",
          type: "AI agent",
          texte:
            "My AI assistant. She sorts my emails, runs my calendar, sums up my meetings and prospects with me on LinkedIn.",
        },
        {
          nom: "Minotions",
          type: "Product",
          texte: "A website address becomes an animated ad in the brand's colours, with no editor and no agency.",
        },
        {
          nom: "Superflux",
          type: "Client",
          texte: "A bilingual French and English website for a B2B marketing agency, built to bring in clients.",
        },
      ],
    },
    faq: {
      surtitre: "Questions",
      titre: "Before you book",
      items: [
        {
          q: "Do we need to change our tools?",
          r: "No. I plug the automations into what you already use: email, CRM, spreadsheets, invoicing.",
        },
        {
          q: "Is our data safe?",
          r: "Your access stays with you, each automation only gets the rights it needs, and everything is documented. I work in line with Quebec's Law 25.",
        },
        {
          q: "What if the agent gets it wrong?",
          r: "Anything going to a client or touching money goes through a human check. The agent prepares, you decide.",
        },
        {
          q: "How soon will we see a difference?",
          r: "A first automation is often running within a few weeks. We start with the task that costs you the most hours.",
        },
      ],
    },
    fin: {
      titre: "How many hours is your team losing this week?",
      texte: "Twenty minutes to find out, and leave with the three tasks to automate first.",
      cta: "Book a 20-min call",
      ou: "or write to me at",
    },
    pied: {
      phrase: "Automation, AI agents and integrations for companies that want their time back.",
      liens: [
        { ancre: "#automatisations", label: "Automations" },
        { ancre: "#methode", label: "Method" },
        { ancre: "#preuves", label: "Work" },
        { ancre: "#faq", label: "FAQ" },
      ],
      contact: "Contact",
      lieu: "Montreal, Quebec",
      droits: "All rights reserved.",
    },
  },
} as const;

function Entete({ surtitre, titre }: { surtitre: string; titre: string }) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-vert-600">{surtitre}</p>
      <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink-950 sm:text-4xl">
        {titre}
      </h2>
    </div>
  );
}

export function SectionsTemps({ locale }: { locale: Locale }) {
  const t = TEXTES[locale];

  return (
    <>
      {/* What gets automated */}
      <section id="automatisations" className="scroll-mt-20 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Entete surtitre={t.auto.surtitre} titre={t.auto.titre} />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {t.auto.cartes.map((c, i) => (
              <article
                key={c.titre}
                className="group flex flex-col rounded-3xl border border-stone-200 bg-white p-6 transition-shadow hover:shadow-[0_30px_60px_-40px_rgba(7,7,10,0.35)]"
              >
                <p className="font-mono text-xs text-stone-400">0{i + 1}</p>
                <h3 className="mt-3 font-display text-xl font-semibold text-ink-950">{c.titre}</h3>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-stone-600">{c.texte}</p>
                {/* The flow, as a tiny pipeline */}
                <ol className="mt-6 flex flex-wrap items-center gap-1.5 rounded-2xl bg-stone-50 p-3 font-mono text-[0.7rem]">
                  {c.flux.map((etape, k) => (
                    <li key={etape} className="flex items-center gap-1.5">
                      <span
                        className={`rounded-md border px-2 py-1 ${
                          k === c.flux.length - 1
                            ? "border-vert-300 bg-vert-50 text-vert-700"
                            : "border-stone-200 bg-white text-stone-600"
                        }`}
                      >
                        {etape}
                      </span>
                      {k < c.flux.length - 1 && (
                        <span aria-hidden className="text-stone-300">
                          →
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
          <p className="mt-8 font-mono text-xs text-stone-500">{t.auto.note}</p>
        </div>
      </section>

      {/* How it works */}
      <section id="methode" className="scroll-mt-20 border-y border-stone-200 bg-stone-50/70 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Entete surtitre={t.methode.surtitre} titre={t.methode.titre} />
          <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {/* The thread that links the steps */}
            <span
              aria-hidden
              className="absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-vert-300 via-stone-300 to-transparent md:block"
            />
            {t.methode.etapes.map((e, i) => (
              <li key={e.titre} className="relative">
                <span className="relative flex size-10 items-center justify-center rounded-full border border-vert-300 bg-white font-mono text-sm font-semibold text-vert-700">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink-950">{e.titre}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-stone-600">{e.texte}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Proof */}
      <section id="preuves" className="scroll-mt-20 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Entete surtitre={t.preuves.surtitre} titre={t.preuves.titre} />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {t.preuves.cartes.map((c) => (
              <article key={c.nom} className="rounded-3xl border border-stone-200 p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-semibold text-ink-950">{c.nom}</h3>
                  <span className="rounded-full border border-stone-200 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-stone-500">
                    {c.type}
                  </span>
                </div>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-stone-600">{c.texte}</p>
                <p className="mt-5 flex items-center gap-2 font-mono text-[0.7rem] text-vert-700">
                  <span className="size-1.5 animate-pulse rounded-full bg-vert-500" aria-hidden />
                  {locale === "fr" ? "en service" : "live"}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-t border-stone-200 bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-[1fr_1.4fr]">
          <Entete surtitre={t.faq.surtitre} titre={t.faq.titre} />
          <div className="divide-y divide-stone-200 border-y border-stone-200">
            {t.faq.items.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-medium text-ink-950 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden
                    className="font-mono text-xl text-vert-600 transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-stone-600">{item.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Last call */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-vert-900 px-6 py-16 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
          />
          <h2 className="relative mx-auto max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            {t.fin.titre}
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-lg text-vert-100/80">{t.fin.texte}</p>
          <div className="relative mt-9 flex flex-col items-center gap-4">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex min-h-12 items-center rounded-full bg-white px-6 text-sm font-semibold text-vert-900 transition-colors hover:bg-vert-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {t.fin.cta}
            </Link>
            <p className="font-mono text-xs text-vert-100/70">
              {t.fin.ou}{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4 hover:text-white">
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

/** Light footer of the "time" site. */
export function PiedTemps({ locale }: { locale: Locale }) {
  const t = TEXTES[locale].pied;
  return (
    <footer className="mt-auto border-t border-stone-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Link href={`/${locale}`} className="font-display text-[1.05rem] font-semibold uppercase tracking-[0.22em] text-ink-950">
            Hephera
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-500">{t.phrase}</p>
        </div>
        <ul className="space-y-2.5 text-sm">
          {t.liens.map((l) => (
            <li key={l.ancre}>
              <Link href={`/${locale}${l.ancre}`} className="text-stone-600 transition-colors hover:text-vert-700">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2.5 text-sm text-stone-600">
          <li className="font-mono text-xs uppercase tracking-[0.18em] text-stone-400">{t.contact}</li>
          <li>
            <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-vert-700">
              {CONTACT_EMAIL}
            </a>
          </li>
          <li>{t.lieu}</li>
        </ul>
      </div>
      <div className="mx-auto max-w-6xl border-t border-stone-200 px-5 py-6 font-mono text-xs text-stone-400 sm:px-8">
        © {new Date().getFullYear()} Hephera. {t.droits}
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AppelFinal, BoutonVert, Entete, Flux } from "@/components/sections/temps/ui-temps";
import { GrilleVivante } from "@/components/sections/temps/magie";
import { SectionConsoleAgent } from "@/components/sections/temps/console-agent";
import { SectionCalculateur } from "@/components/sections/temps/calculateur";
import { isLocale, locales } from "@/lib/i18n";
import {
  fichesServices,
  lienService,
  serviceDepuisSlug,
  servicesTemps,
  slugsServices,
} from "@/lib/services-temps";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    servicesTemps.map((s) => ({ locale, slug: slugsServices[locale][s] })),
  );
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const s = serviceDepuisSlug(locale, slug);
  if (!s) return {};
  const f = fichesServices[locale][s];
  return {
    title: `${f.nom} · ${f.accroche}`,
    description: f.intro,
    alternates: {
      canonical: `/${locale}/services/${slug}`,
      languages: {
        fr: `/fr/services/${slugsServices.fr[s]}`,
        en: `/en/services/${slugsServices.en[s]}`,
      },
    },
  };
}

const LIBELLES = {
  fr: {
    services: "Services",
    cta: "Réserver un appel de 20 min",
    regle: "Ce que ça règle",
    regleTitre: "Vous vous reconnaissez ?",
    livre: "Ce que je mets en place",
    livreTitre: "Concrètement, vous recevez",
    exemples: "Exemples",
    exemplesTitre: "À quoi ça ressemble",
    outils: "Avec quoi",
    methode: "Comment ça se passe",
    etapes: ["Appel de 20 min", "Diagnostic chiffré", "Mise en place et formation"],
    autres: "Les autres services",
  },
  en: {
    services: "Services",
    cta: "Book a 20-min call",
    regle: "What it fixes",
    regleTitre: "Sound familiar?",
    livre: "What I set up",
    livreTitre: "In practice, you get",
    exemples: "Examples",
    exemplesTitre: "What it looks like",
    outils: "With what",
    methode: "How it works",
    etapes: ["20-min call", "Costed diagnosis", "Build and training"],
    autres: "Other services",
  },
} as const;

export default async function ServicePage({ params }: PageProps<"/[locale]/services/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const s = serviceDepuisSlug(locale, slug);
  if (!s) notFound();

  const f = fichesServices[locale][s];
  const l = LIBELLES[locale];
  const autres = servicesTemps.filter((x) => x !== s);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-stone-200 bg-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(rgba(7,7,10,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(7,7,10,0.06)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_75%_30%,black,transparent_70%)]"
        />
        <GrilleVivante />
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <nav aria-label="Fil d'Ariane" className="font-mono text-xs text-stone-500">
              <Link href={`/${locale}/services`} className="hover:text-vert-700">
                {l.services}
              </Link>{" "}
              / <span className="text-vert-600">{f.nom}</span>
            </nav>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink-950 sm:text-6xl">
              {f.nom}
            </h1>
            <p className="mt-4 font-display text-2xl font-medium leading-snug text-vert-600 sm:text-3xl">
              {f.accroche}
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">{f.intro}</p>
            <div className="mt-9">
              <BoutonVert href={`/${locale}/contact`}>{l.cta}</BoutonVert>
            </div>
          </div>
          {/* What you get back, with the first example as a tiny pipeline */}
          <div className="rounded-3xl border border-stone-200 bg-white/80 p-6 shadow-[0_30px_80px_-50px_rgba(7,7,10,0.35)] backdrop-blur-sm">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-stone-500">{f.gain}</p>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-stone-100">
              <div className="jauge-temps h-full rounded-full bg-gradient-to-r from-vert-300 to-vert-600" />
            </div>
            <div className="mt-6">
              <Flux etapes={f.exemples[0].flux} />
            </div>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-[1fr_1.3fr]">
          <Entete surtitre={l.regle} titre={l.regleTitre} />
          <ul className="grid gap-3">
            {f.problemes.map((p) => (
              <li
                key={p}
                className="flex gap-3 rounded-2xl border border-stone-200 bg-stone-50/60 px-5 py-4 text-[0.95rem] leading-relaxed text-stone-700"
              >
                <span aria-hidden className="font-mono text-stone-400">
                  ·
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Deliverables */}
      <section className="border-y border-stone-200 bg-stone-50/70 py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-[1fr_1.3fr]">
          <Entete surtitre={l.livre} titre={l.livreTitre} />
          <ul className="grid gap-3 sm:grid-cols-2">
            {f.livrables.map((x) => (
              <li key={x} className="rounded-2xl border border-vert-100 bg-white p-5">
                <span
                  aria-hidden
                  className="flex size-7 items-center justify-center rounded-full bg-vert-50 font-mono text-sm text-vert-700"
                >
                  ✓
                </span>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-stone-700">{x}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Examples, tools, method */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Entete surtitre={l.exemples} titre={l.exemplesTitre} />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {f.exemples.map((e) => (
              <article key={e.titre} className="flex flex-col rounded-3xl border border-stone-200 p-6">
                <h3 className="font-display text-xl font-semibold text-ink-950">{e.titre}</h3>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-stone-600">{e.texte}</p>
                <div className="mt-6">
                  <Flux etapes={e.flux} />
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 grid gap-10 border-t border-stone-200 pt-10 md:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-stone-500">{l.outils}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {f.outils.map((o) => (
                  <li
                    key={o}
                    className="rounded-full border border-stone-200 px-3 py-1.5 font-mono text-xs text-stone-600"
                  >
                    {o}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-stone-500">{l.methode}</p>
              <ol className="mt-4 space-y-2">
                {l.etapes.map((e, i) => (
                  <li key={e} className="flex items-center gap-3 text-[0.95rem] text-stone-700">
                    <span className="flex size-7 items-center justify-center rounded-full border border-vert-300 font-mono text-xs text-vert-700">
                      {i + 1}
                    </span>
                    {e}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* The live demo where it says the most */}
      {s === "agents" && <SectionConsoleAgent locale={locale} />}
      {s === "automatisation" && <SectionCalculateur locale={locale} />}

      {/* Other services */}
      <section className="border-t border-stone-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-stone-500">{l.autres}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {autres.map((x) => (
              <Link
                key={x}
                href={lienService(locale, x)}
                className="group rounded-2xl border border-stone-200 p-5 transition-colors hover:border-vert-400"
              >
                <p className="flex items-center justify-between font-display text-lg font-semibold text-ink-950">
                  {fichesServices[locale][x].nom}
                  <span
                    aria-hidden
                    className="text-stone-400 transition-transform group-hover:translate-x-1 group-hover:text-vert-600"
                  >
                    →
                  </span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{fichesServices[locale][x].court}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AppelFinal locale={locale} />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AppelFinal, Entete, Flux } from "@/components/sections/temps/ui-temps";
import { GrilleVivante } from "@/components/sections/temps/magie";
import { isLocale, locales } from "@/lib/i18n";
import { fichesServices, lienService, servicesTemps } from "@/lib/services-temps";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const TEXTES = {
  fr: {
    meta: "Services : automatisation, agents IA, sites web et conseil IA",
    description:
      "Automatisation, agents IA, sites web techniques et formation IA : quatre façons de rendre des heures à votre équipe.",
    surtitre: "Services",
    titre: "Quatre façons de vous rendre du temps.",
    intro:
      "On commence toujours par la même question : qu'est-ce qui prend le plus d'heures à votre équipe ? Le service suit la réponse.",
    voir: "Voir le service",
  },
  en: {
    meta: "Services: automation, AI agents, websites and AI consulting",
    description:
      "Automation, AI agents, technical websites and AI training: four ways to give your team its hours back.",
    surtitre: "Services",
    titre: "Four ways to give you time back.",
    intro:
      "We always start with the same question: what takes your team the most hours? The service follows the answer.",
    voir: "See the service",
  },
} as const;

export async function generateMetadata({ params }: PageProps<"/[locale]/services">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = TEXTES[locale];
  return {
    title: t.meta,
    description: t.description,
    alternates: { canonical: `/${locale}/services`, languages: { fr: "/fr/services", en: "/en/services" } },
  };
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = TEXTES[locale];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(rgba(7,7,10,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(7,7,10,0.06)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_70%_20%,black,transparent_70%)]"
        />
        <GrilleVivante />
        <div className="mx-auto max-w-6xl px-5 pb-10 pt-16 sm:px-8 sm:pt-24">
          <Entete surtitre={t.surtitre} titre={t.titre} niveau="h1" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">{t.intro}</p>
        </div>
      </section>

      <section className="bg-white pb-20 sm:pb-28">
        <div className="mx-auto grid max-w-6xl gap-5 px-5 sm:px-8 md:grid-cols-2">
          {servicesTemps.map((s, i) => {
            const f = fichesServices[locale][s];
            return (
              <Link
                key={s}
                href={lienService(locale, s)}
                className="group flex flex-col rounded-3xl border border-stone-200 bg-white p-7 transition-all hover:border-vert-300 hover:shadow-[0_30px_60px_-40px_rgba(7,7,10,0.35)]"
              >
                <p className="font-mono text-xs text-stone-400">0{i + 1}</p>
                <h2 className="mt-3 font-display text-2xl font-semibold text-ink-950">{f.nom}</h2>
                <p className="mt-2 font-display text-lg text-vert-600">{f.accroche}</p>
                <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-stone-600">{f.court}</p>
                <div className="mt-6">
                  <Flux etapes={f.exemples[0].flux} />
                </div>
                <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-vert-700">
                  {t.voir}
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <AppelFinal locale={locale} />
    </>
  );
}

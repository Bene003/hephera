import Image from "next/image";

import { AppelFinal, BoutonVert } from "@/components/sections/temps/ui-temps";
import { GrilleVivante, TexteDecode } from "@/components/sections/temps/magie";
import { aPropos } from "@/lib/a-propos";
import type { Locale } from "@/lib/i18n";

/** The founder page, shared by /fr/a-propos and /en/about. White page, green accent. */
export function APropos({ locale }: { locale: Locale }) {
  const t = aPropos[locale];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(rgba(7,7,10,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(7,7,10,0.06)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_75%_40%,black,transparent_70%)]"
        />
        <GrilleVivante />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-vert-600">
              <TexteDecode texte={t.eyebrow} />
            </p>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-balance text-ink-950 sm:text-5xl">
              {t.title} <span className="text-vert-600">{t.titleAccent}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">{t.lead}</p>
            <div className="mt-9">
              <BoutonVert href={`/${locale}/contact`}>{t.cta}</BoutonVert>
            </div>
          </div>

          {/* Portrait on a soft green glow. */}
          <div className="relative mx-auto w-56 sm:w-64 lg:w-72">
            <span aria-hidden className="absolute inset-x-6 bottom-0 top-10 rounded-full bg-vert-300/40 blur-3xl" />
            <div className="relative aspect-[550/700] overflow-hidden rounded-3xl border border-stone-200 bg-gradient-to-b from-stone-100 to-stone-200">
              <Image
                src="/images/eben.png"
                alt={t.photoAlt}
                fill
                priority
                sizes="(min-width: 1024px) 18rem, 16rem"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-stone-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">{t.storyTitle}</h2>
            <div className="mt-6 space-y-5 leading-relaxed text-stone-600">
              {t.story.map((paragraphe) => (
                <p key={paragraphe.slice(0, 32)}>{paragraphe}</p>
              ))}
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-6 self-start border-t border-stone-200 pt-8 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            {t.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-stone-500">{stat.label}</dt>
                <dd className="mt-2 font-display text-3xl font-semibold text-vert-600 sm:text-4xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-stone-50/70">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">{t.principlesTitle}</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-3">
            {t.principles.map((principe, i) => (
              <li key={principe.title} className="rounded-3xl border border-stone-200 bg-white p-6">
                <span className="font-mono text-xs text-vert-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink-950">{principe.title}</h3>
                <p className="mt-2 leading-relaxed text-stone-600">{principe.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-20 sm:pt-28">
        <AppelFinal locale={locale} titre={t.ctaTitle} />
      </div>
    </>
  );
}

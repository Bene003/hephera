import Link from "next/link";
import { CONTACT_EMAIL, type Locale } from "@/lib/i18n";
import { TexteDecode } from "./magie";

/** Shared pieces of the "time" site: section heading, green button, tiny pipeline, last call. */

export function Entete({
  surtitre,
  titre,
  niveau = "h2",
}: {
  surtitre: string;
  titre: string;
  niveau?: "h1" | "h2";
}) {
  const Titre = niveau;
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-vert-600">
        <TexteDecode texte={surtitre} />
      </p>
      <Titre
        className={`mt-4 font-display font-semibold leading-tight tracking-tight text-ink-950 ${
          niveau === "h1" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"
        }`}
      >
        {titre}
      </Titre>
    </div>
  );
}

export function BoutonVert({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-12 items-center rounded-full bg-vert-600 px-6 text-sm font-semibold text-white shadow-[0_14px_40px_-16px_rgba(15,133,75,0.8)] transition-colors hover:bg-vert-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vert-500"
    >
      {children}
    </Link>
  );
}

/**
 * A flow drawn as a tiny pipeline: grey steps, the last one green. A pulse runs through the
 * steps in turn, like data passing from one tool to the next (globals.css, .flux-*).
 */
export function Flux({ etapes }: { etapes: readonly string[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-stone-50 p-3 font-mono text-[0.7rem]">
      {etapes.map((etape, k) => {
        const derniere = k === etapes.length - 1;
        const decalage = { "--k": k } as React.CSSProperties;
        return (
          <li key={etape} className="flex items-center gap-1.5">
            <span
              style={decalage}
              className={`rounded-md border px-2 py-1 ${
                derniere
                  ? "flux-arrivee border-vert-300 bg-vert-50 text-vert-700"
                  : "flux-etape border-stone-200 bg-white text-stone-600"
              }`}
            >
              {etape}
            </span>
            {!derniere && (
              <span aria-hidden style={decalage} className="flux-fleche text-stone-300">
                →
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

const FIN = {
  fr: {
    titre: "Combien d'heures votre équipe perd-elle cette semaine ?",
    texte: "Vingt minutes pour le savoir, et repartir avec les trois tâches à automatiser en premier.",
    cta: "Réserver un appel de 20 min",
    ou: "ou écrivez-moi à",
  },
  en: {
    titre: "How many hours is your team losing this week?",
    texte: "Twenty minutes to find out, and leave with the three tasks to automate first.",
    cta: "Book a 20-min call",
    ou: "or write to me at",
  },
} as const;

/** The dark green block that closes every page. */
export function AppelFinal({ locale, titre }: { locale: Locale; titre?: string }) {
  const t = FIN[locale];
  return (
    <section className="px-5 pb-20 sm:px-8 sm:pb-28">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-vert-900 px-6 py-16 text-center sm:px-12 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
        />
        <h2 className="relative mx-auto max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
          {titre ?? t.titre}
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-lg text-vert-100/80">{t.texte}</p>
        <div className="relative mt-9 flex flex-col items-center gap-4">
          <Link
            href={`/${locale}/contact`}
            className="inline-flex min-h-12 items-center rounded-full bg-white px-6 text-sm font-semibold text-vert-900 transition-colors hover:bg-vert-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.cta}
          </Link>
          <p className="font-mono text-xs text-vert-100/70">
            {t.ou}{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4 hover:text-white">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

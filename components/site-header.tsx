"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Wordmark } from "./logo";
import { switchLocalePath } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/content";

type Props = {
  locale: Locale;
  nav: Dictionary["nav"];
};

/**
 * A light bar for the "time" site: the name, the call to book, and the language.
 */
export function SiteHeader({ locale, nav }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const other: Locale = locale === "fr" ? "en" : "fr";
  const otherHref = switchLocalePath(pathname, locale, other);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-stone-200 bg-white/85 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href={`/${locale}`} className="flex items-center">
          <Wordmark className="!text-ink-950" />
        </Link>

        <nav aria-label="Navigation" className="ml-auto mr-4 hidden items-center gap-1 sm:flex">
          {[
            { href: `/${locale}/services`, label: "Services" },
            { href: locale === "fr" ? "/fr/a-propos" : "/en/about", label: locale === "fr" ? "À propos" : "About" },
          ].map((lien) => (
            <Link
              key={lien.href}
              href={lien.href}
              className={`inline-flex min-h-10 items-center rounded-full px-3.5 text-sm font-medium transition-colors hover:text-vert-700 ${
                pathname.startsWith(lien.href) ? "text-vert-700" : "text-stone-600"
              }`}
            >
              {lien.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href={`/${locale}/contact`}
            className="inline-flex min-h-10 items-center rounded-full bg-ink-950 px-4 text-sm font-medium text-white transition-colors hover:bg-vert-700 focus-visible:outline-2 focus-visible:outline-vert-500"
          >
            {locale === "fr" ? "Réserver un appel" : "Book a call"}
          </Link>
          <Link
            href={otherHref}
            hrefLang={other}
            className="inline-flex min-h-10 items-center rounded-full border border-stone-200 px-3.5 text-xs font-medium tracking-wide text-stone-600 transition-colors hover:border-vert-400 hover:text-ink-950"
          >
            {other.toUpperCase()}
          </Link>
        </div>
      </div>
    </header>
  );
}

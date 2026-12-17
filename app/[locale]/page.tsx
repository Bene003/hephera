import { notFound } from "next/navigation";
import { HeroTemps } from "@/components/sections/temps/hero-temps";
import { SectionsTemps } from "@/components/sections/temps/sections-temps";
import { getDictionary } from "@/lib/content";
import { isLocale, SITE_URL, CONTACT_EMAIL } from "@/lib/i18n";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Hephera",
    description: dict.meta.description,
    url: `${SITE_URL}/${locale}`,
    email: CONTACT_EMAIL,
    knowsLanguage: ["fr", "en"],
    serviceType: Object.values(dict.serviceContent).map(
      (service) => service.name,
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* The "time" site: the hourglass hero, then the page. */}
      <HeroTemps locale={locale} />
      <SectionsTemps locale={locale} />
    </>
  );
}

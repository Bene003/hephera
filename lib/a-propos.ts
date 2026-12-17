import type { Locale } from "./i18n";

/**
 * The founder page. Rewritten from the old personal portfolio (eben.live) for
 * prospects rather than recruiters: who builds their project, and why that
 * matters to them.
 */
export const aPropos = {
  fr: {
    metaTitle: "À propos d'Eben Kwete, fondateur",
    metaDescription:
      "Eben Kwete, fondateur d'Hephera : formé en informatique à l'UQAM, il construit lui-même les automatisations et les agents IA qui rendent des heures aux équipes.",
    eyebrow: "À propos",
    title: "Eben Kwete,",
    titleAccent: "fondateur d'Hephera",
    lead: "Je construis moi-même les automatisations, les agents IA et les sites d'Hephera. Vous parlez directement à la personne qui fait le travail, et qui se sert de l'IA tous les jours.",
    photoAlt: "Portrait d'Eben Kwete, fondateur d'Hephera",
    storyTitle: "Mon parcours",
    story: [
      "J'ai étudié l'informatique à l'UQAM, de 2019 à 2022. C'est là que j'ai appris à construire un logiciel de bout en bout : les données, l'architecture, puis l'interface.",
      "J'ai ensuite travaillé pour des entreprises en France et au Canada, sur des boutiques en ligne, des plateformes de réservation et des sites vitrines.",
      "Aujourd'hui, je me concentre sur ce qui rend du temps aux équipes : automatisations, agents IA et sites branchés sur leurs outils. Je construis aussi mes propres produits, comme Ruby, mon assistante IA, et Minotions. Ce que je vous propose, je l'utilise d'abord moi-même.",
      "Basé au Canada, je travaille à distance, en français comme en anglais.",
    ],
    stats: [
      { value: "UQAM", label: "Informatique, 2019 à 2022" },
      { value: "13+", label: "Projets livrés" },
      { value: "2", label: "Pays : France et Canada" },
    ],
    principlesTitle: "Ce qui guide chaque projet",
    principles: [
      { title: "Mesuré", body: "On compte les heures avant, et les heures rendues après." },
      { title: "Sous contrôle", body: "L'IA prépare, un humain décide. Rien de sensible ne part sans validation." },
      { title: "Livré", body: "Une automatisation qui ne tourne pas n'est qu'une idée." },
    ],
    ctaTitle: "Combien d'heures votre équipe perd-elle cette semaine ?",
    ctaBody: "Vingt minutes pour le savoir.",
    cta: "Réserver un appel de 20 min",
  },
  en: {
    metaTitle: "About Eben Kwete, founder",
    metaDescription:
      "Eben Kwete, founder of Hephera: trained in computer science at UQAM, he builds the automations and AI agents that give teams their hours back.",
    eyebrow: "About",
    title: "Eben Kwete,",
    titleAccent: "founder of Hephera",
    lead: "I build Hephera's automations, AI agents and websites myself. You talk directly to the person doing the work, who uses AI every day.",
    photoAlt: "Portrait of Eben Kwete, founder of Hephera",
    storyTitle: "My background",
    story: [
      "I studied computer science at UQAM from 2019 to 2022. That is where I learned to build software end to end: the data, the architecture, then the interface.",
      "I then worked for businesses in France and Canada, on online stores, booking platforms and business websites.",
      "Today I focus on what gives teams their time back: automations, AI agents and websites plugged into their tools. I also build my own products, like Ruby, my AI assistant, and Minotions. What I offer you, I use myself first.",
      "Based in Canada, I work remotely, in English and French.",
    ],
    stats: [
      { value: "UQAM", label: "Computer science, 2019 to 2022" },
      { value: "13+", label: "Projects delivered" },
      { value: "2", label: "Countries: France and Canada" },
    ],
    principlesTitle: "What guides every project",
    principles: [
      { title: "Measured", body: "We count the hours before, and the hours given back after." },
      { title: "In control", body: "AI prepares, a human decides. Nothing sensitive goes out unchecked." },
      { title: "Shipped", body: "An automation that doesn't run is only an idea." },
    ],
    ctaTitle: "How many hours is your team losing this week?",
    ctaBody: "Twenty minutes to find out.",
    cta: "Book a 20-min call",
  },
} satisfies Record<Locale, unknown>;

export { aProposSlug } from "./a-propos-slug";

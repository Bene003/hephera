import type { Locale } from "./i18n";

/**
 * The services of the "time" site: everything is sold as hours given back.
 * Slugs are localized; the old ones (web development, SEO, consulting) redirect here
 * (next.config.ts).
 */

export const servicesTemps = ["automatisation", "agents", "sites", "conseil"] as const;
export type ServiceTemps = (typeof servicesTemps)[number];

export const slugsServices: Record<Locale, Record<ServiceTemps, string>> = {
  fr: {
    automatisation: "automatisation",
    agents: "agents-ia",
    sites: "sites-web",
    conseil: "conseil-ia",
  },
  en: {
    automatisation: "automation",
    agents: "ai-agents",
    sites: "websites",
    conseil: "ai-consulting",
  },
};

export const lienService = (locale: Locale, s: ServiceTemps) =>
  `/${locale}/services/${slugsServices[locale][s]}`;

export const serviceDepuisSlug = (locale: Locale, slug: string) =>
  servicesTemps.find((s) => slugsServices[locale][s] === slug);

type Exemple = { titre: string; texte: string; flux: string[] };

export type FicheService = {
  nom: string;
  accroche: string;
  intro: string;
  court: string;
  gain: string;
  problemes: string[];
  livrables: string[];
  exemples: Exemple[];
  outils: string[];
};

export const fichesServices: Record<Locale, Record<ServiceTemps, FicheService>> = {
  fr: {
    automatisation: {
      nom: "Automatisation",
      accroche: "Les tâches répétitives se font toutes seules.",
      intro:
        "Saisies, relances, copier-coller entre outils, fichiers à renommer, rapports à recopier : je repère ce qui revient chaque semaine et je le confie à des automatisations fiables, branchées sur les outils que vous avez déjà.",
      court: "Les données passent d'un outil à l'autre, les relances partent, les rapports se remplissent.",
      gain: "Heures de saisie et de suivi rendues chaque semaine",
      problemes: [
        "Quelqu'un recopie les mêmes informations dans deux ou trois outils.",
        "Les relances dépendent de la mémoire de chacun, et certaines se perdent.",
        "Le rapport du lundi prend une demi-journée à assembler.",
        "Une erreur de frappe dans une facture coûte des allers-retours avec le client.",
      ],
      livrables: [
        "Une carte des tâches répétitives, avec les heures qu'elles coûtent",
        "Les automatisations construites, testées sur vos vraies données",
        "Des alertes si quelque chose bloque, pour ne jamais travailler à l'aveugle",
        "Une documentation simple : ce qui tourne, quand, et comment l'arrêter",
      ],
      exemples: [
        {
          titre: "Formulaire vers CRM",
          texte: "Chaque demande du site arrive dans le CRM, avec un accusé de réception et une tâche pour le bon vendeur.",
          flux: ["formulaire", "CRM", "courriel", "vendeur ✓"],
        },
        {
          titre: "Factures et relances",
          texte: "Les factures se créent depuis les ventes, et les impayés reçoivent une relance polie au bon moment.",
          flux: ["vente", "facture", "relance", "payé ✓"],
        },
        {
          titre: "Rapport hebdomadaire",
          texte: "Les chiffres de la semaine sont rassemblés et envoyés à l'équipe chaque lundi matin.",
          flux: ["outils", "tableur", "rapport", "lundi ✓"],
        },
      ],
      outils: ["Make", "n8n", "Zapier", "API", "Google Workspace", "Microsoft 365", "scripts sur mesure"],
    },
    agents: {
      nom: "Agents IA",
      accroche: "Un collègue qui ne dort pas, et qui vous demande avant d'agir.",
      intro:
        "Un agent IA lit, trie, résume et prépare. Il traite vos courriels, répond aux questions simples, cherche dans vos documents et prépare la prospection. Tout ce qui part vers un client ou touche à l'argent attend votre validation.",
      court: "Courriels triés, réponses préparées, documents résumés, prospection préparée.",
      gain: "Heures de lecture, de tri et de rédaction rendues",
      problemes: [
        "La boîte de réception déborde et les demandes importantes se noient.",
        "Les mêmes questions clients reviennent et prennent du temps à chaque fois.",
        "Personne n'a le temps de résumer les réunions ni de tenir les comptes rendus.",
        "La prospection demande des heures de recherche avant le premier message.",
      ],
      livrables: [
        "Un agent conçu pour une mission précise, pas un gadget",
        "Des garde-fous : validation humaine, accès limités, journal de chaque action",
        "Le branchement sur vos outils : courriel, agenda, CRM, documents",
        "Une formation courte de l'équipe pour bien travailler avec lui",
      ],
      exemples: [
        {
          titre: "Tri des courriels",
          texte: "L'agent classe, résume et prépare une réponse. Vous relisez et vous envoyez.",
          flux: ["courriel", "agent IA", "brouillon", "vous ✓"],
        },
        {
          titre: "Comptes rendus de réunion",
          texte: "La réunion est résumée, les décisions et les tâches sont envoyées à chacun.",
          flux: ["réunion", "agent IA", "résumé", "tâches ✓"],
        },
        {
          titre: "Prospection préparée",
          texte: "L'agent cherche les bons décideurs et prépare un premier message personnalisé, que vous validez.",
          flux: ["cible", "recherche", "message", "vous ✓"],
        },
      ],
      outils: ["Claude", "OpenAI", "LinkedIn", "Gmail", "Outlook", "Notion", "agents sur mesure"],
    },
    sites: {
      nom: "Sites web techniques",
      accroche: "Un site rapide qui travaille pour vous, branché sur vos outils.",
      intro:
        "Un site qui charge vite, se trouve sur Google et ne s'arrête pas au formulaire : chaque demande arrive au bon endroit, sans ressaisie. Bilingue si vous en avez besoin.",
      court: "Rapide, bien référencé, bilingue, et relié à votre CRM.",
      gain: "Demandes traitées sans ressaisie",
      problemes: [
        "Le site est lent ou difficile à mettre à jour.",
        "Les demandes arrivent par courriel et sont recopiées à la main.",
        "Le site n'apparaît pas quand vos clients cherchent ce que vous faites.",
        "La version anglaise est absente ou à moitié traduite.",
      ],
      livrables: [
        "Un site sur mesure, rapide sur téléphone comme sur ordinateur",
        "Le référencement technique fait dès le départ",
        "Les formulaires reliés à vos outils",
        "Un site bilingue français et anglais si besoin",
      ],
      exemples: [
        {
          titre: "Superflux",
          texte: "Site bilingue pour une agence de marketing B2B.",
          flux: ["visiteur", "site", "demande", "agence ✓"],
        },
        {
          titre: "Dany Game Collection",
          texte: "Site pour une collection de jeux de société.",
          flux: ["joueur", "site", "jeux", "achat ✓"],
        },
        {
          titre: "Pop’nDance",
          texte: "Site et boutique pour des peluches qui dansent et prennent vie dans une appli.",
          flux: ["parent", "boutique", "panier", "commande ✓"],
        },
      ],
      outils: ["Next.js", "React", "SEO technique", "Stripe", "CRM", "hébergement rapide"],
    },
    conseil: {
      nom: "Conseil et formation IA",
      accroche: "Savoir où l'IA vous fait gagner du temps, et où elle ne sert à rien.",
      intro:
        "Avant d'automatiser, il faut savoir quoi automatiser. Je fais le point avec vous, je chiffre le temps à gagner et je forme votre équipe à utiliser l'IA chaque jour, avec des règles claires sur les données.",
      court: "Diagnostic du temps perdu, choix des outils, formation de l'équipe.",
      gain: "Une équipe qui sait se servir de l'IA",
      problemes: [
        "Tout le monde parle d'IA, mais personne ne sait par où commencer.",
        "Chacun utilise ses outils dans son coin, sans règles sur les données.",
        "Des abonnements s'accumulent sans gain visible.",
        "Les dirigeants veulent des chiffres avant d'investir.",
      ],
      livrables: [
        "Un diagnostic : les tâches, les heures, et ce qui vaut la peine",
        "Une feuille de route par ordre de gain",
        "Une formation pratique de l'équipe, sur ses propres tâches",
        "Des règles d'usage de l'IA adaptées à la Loi 25",
      ],
      exemples: [
        {
          titre: "Diagnostic",
          texte: "Une semaine de tâches passée au crible, avec les heures à gagner.",
          flux: ["entretiens", "tâches", "heures", "priorités ✓"],
        },
        {
          titre: "Atelier d'équipe",
          texte: "Chacun repart avec ses propres raccourcis IA, testés sur son vrai travail.",
          flux: ["équipe", "atelier", "pratique", "autonomie ✓"],
        },
        {
          titre: "Règles d'usage",
          texte: "Ce qu'on peut confier à l'IA, ce qu'on ne lui confie jamais, et pourquoi.",
          flux: ["données", "règles", "outils", "sérénité ✓"],
        },
      ],
      outils: ["Claude", "ChatGPT", "Copilot", "Notion", "Google Workspace", "Loi 25"],
    },
  },
  en: {
    automatisation: {
      nom: "Automation",
      accroche: "Repetitive tasks run on their own.",
      intro:
        "Data entry, follow-ups, copy-paste between tools, files to rename, reports to rebuild: I find what comes back every week and hand it to reliable automations, plugged into the tools you already use.",
      court: "Data moves between tools, follow-ups go out, reports fill themselves.",
      gain: "Hours of entry and follow-up given back every week",
      problemes: [
        "Someone types the same information into two or three tools.",
        "Follow-ups depend on everyone's memory, and some get lost.",
        "Monday's report takes half a day to put together.",
        "A typo on an invoice means back-and-forth with the client.",
      ],
      livrables: [
        "A map of repetitive tasks, with the hours they cost",
        "Automations built and tested on your real data",
        "Alerts when something gets stuck, so nothing runs blind",
        "Simple documentation: what runs, when, and how to stop it",
      ],
      exemples: [
        {
          titre: "Form to CRM",
          texte: "Every request from the site lands in the CRM, with a confirmation and a task for the right salesperson.",
          flux: ["form", "CRM", "email", "sales ✓"],
        },
        {
          titre: "Invoices and reminders",
          texte: "Invoices are created from sales, and unpaid ones get a polite reminder at the right time.",
          flux: ["sale", "invoice", "reminder", "paid ✓"],
        },
        {
          titre: "Weekly report",
          texte: "The week's numbers are gathered and sent to the team every Monday morning.",
          flux: ["tools", "sheet", "report", "Monday ✓"],
        },
      ],
      outils: ["Make", "n8n", "Zapier", "APIs", "Google Workspace", "Microsoft 365", "custom scripts"],
    },
    agents: {
      nom: "AI agents",
      accroche: "A colleague who never sleeps, and asks before acting.",
      intro:
        "An AI agent reads, sorts, sums up and prepares. It handles your emails, answers simple questions, searches your documents and prepares prospecting. Anything going to a client or touching money waits for your approval.",
      court: "Emails sorted, replies drafted, documents summed up, prospecting prepared.",
      gain: "Hours of reading, sorting and writing given back",
      problemes: [
        "The inbox overflows and important requests get buried.",
        "The same client questions come back and take time every time.",
        "Nobody has time to sum up meetings or keep minutes.",
        "Prospecting takes hours of research before the first message.",
      ],
      livrables: [
        "An agent built for one clear job, not a gadget",
        "Guardrails: human approval, limited access, a log of every action",
        "Connection to your tools: email, calendar, CRM, documents",
        "A short training so the team works well with it",
      ],
      exemples: [
        {
          titre: "Email triage",
          texte: "The agent sorts, sums up and drafts a reply. You review and send.",
          flux: ["email", "AI agent", "draft", "you ✓"],
        },
        {
          titre: "Meeting minutes",
          texte: "The meeting is summed up, decisions and tasks are sent to each person.",
          flux: ["meeting", "AI agent", "summary", "tasks ✓"],
        },
        {
          titre: "Prepared prospecting",
          texte: "The agent finds the right decision-makers and drafts a personal first message for you to approve.",
          flux: ["target", "research", "message", "you ✓"],
        },
      ],
      outils: ["Claude", "OpenAI", "LinkedIn", "Gmail", "Outlook", "Notion", "custom agents"],
    },
    sites: {
      nom: "Technical websites",
      accroche: "A fast site that works for you, plugged into your tools.",
      intro:
        "A site that loads fast, shows up on Google and doesn't stop at the form: every request lands in the right place, with no retyping. Bilingual if you need it.",
      court: "Fast, well ranked, bilingual, and connected to your CRM.",
      gain: "Requests handled with no retyping",
      problemes: [
        "The site is slow or hard to update.",
        "Requests arrive by email and get retyped by hand.",
        "The site doesn't show up when clients search for what you do.",
        "The French or English version is missing or half translated.",
      ],
      livrables: [
        "A custom site, fast on phone and desktop",
        "Technical SEO done from day one",
        "Forms connected to your tools",
        "A bilingual French and English site if needed",
      ],
      exemples: [
        {
          titre: "Superflux",
          texte: "A bilingual site for a B2B marketing agency.",
          flux: ["visitor", "site", "request", "agency ✓"],
        },
        {
          titre: "Dany Game Collection",
          texte: "A site for a collection of board games.",
          flux: ["player", "site", "games", "purchase ✓"],
        },
        {
          titre: "Pop’nDance",
          texte: "A site and shop for plush toys that dance and come alive in an app.",
          flux: ["parent", "shop", "cart", "order ✓"],
        },
      ],
      outils: ["Next.js", "React", "technical SEO", "Stripe", "CRM", "fast hosting"],
    },
    conseil: {
      nom: "AI consulting and training",
      accroche: "Know where AI saves you time, and where it's useless.",
      intro:
        "Before automating, you need to know what to automate. I take stock with you, put a number on the time to win and train your team to use AI every day, with clear rules on data.",
      court: "Lost-time diagnosis, tool choices, team training.",
      gain: "A team that knows how to use AI",
      problemes: [
        "Everyone talks about AI, nobody knows where to start.",
        "Each person uses tools on their own, with no rules on data.",
        "Subscriptions pile up with no visible gain.",
        "Leaders want numbers before investing.",
      ],
      livrables: [
        "A diagnosis: the tasks, the hours, and what is worth it",
        "A roadmap ordered by gain",
        "Hands-on team training, on their own tasks",
        "AI usage rules suited to Quebec's Law 25",
      ],
      exemples: [
        {
          titre: "Diagnosis",
          texte: "A week of tasks under the microscope, with the hours to win.",
          flux: ["interviews", "tasks", "hours", "priorities ✓"],
        },
        {
          titre: "Team workshop",
          texte: "Everyone leaves with their own AI shortcuts, tested on their real work.",
          flux: ["team", "workshop", "practice", "autonomy ✓"],
        },
        {
          titre: "Usage rules",
          texte: "What you can hand to AI, what you never do, and why.",
          flux: ["data", "rules", "tools", "peace of mind ✓"],
        },
      ],
      outils: ["Claude", "ChatGPT", "Copilot", "Notion", "Google Workspace", "Law 25"],
    },
  },
};

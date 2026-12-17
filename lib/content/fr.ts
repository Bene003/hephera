import type { ServiceKey } from "../services";

export const fr = {
  meta: {
    title: "Hephera — Automatisation et agents IA | Rendez des heures à votre équipe",
    description:
      "Automatisations, agents IA et intégrations pour les PME du Québec : relances, saisies, copier-coller et rapports se font tout seuls. Votre équipe retrouve son temps.",
    ogAlt: "Hephera : automatisation et agents IA. Vos heures filent, je les fais remonter.",
  },

  nav: {
    services: "Services",
    method: "Méthode",
    figures: "Chiffres clés",
    about: "À propos",
    labs: "Labs",
    carte: "Carte",
    contact: "Contact",
    cta: "Démarrer un projet",
    menu: "Menu",
    close: "Fermer",
    switchTo: "English",
  },

  hero: {
    eyebrow: "Studio numérique",
    titleStart: "Nous construisons les",
    titleAccent: "outils numériques",
    titleEnd: "qui font grandir votre entreprise.",
    question: "Qu'est-ce qu'on construit ensemble ?",
    primaryCta: "Démarrer un projet",
    secondaryCta: "Voir les services",
    methodCta: "Voir notre méthode",
    referencesCta: "Voir nos références",
    emailLabel: "Écrivez-nous :",
    copied: "Adresse copiée",
    marquee: [
      "Sites vitrines",
      "Sites sur mesure",
      "Refonte",
      "Référencement Google",
      "SEO local",
      "Google Business Profile",
      "Agents IA",
      "Chatbots",
      "Workflows",
      "Audit numérique",
      "Stratégie digitale",
      "Conversion",
    ],
  },

  manifesto: {
    lineOne: "Nous ne livrons pas des sites web.",
    lineTwo: "Nous livrons des outils qui travaillent.",
  },

  clients: {
    eyebrow: "Références",
    title: "Des entreprises qui tournent déjà avec nos outils",
    subtitle:
      "E-commerce, mode, maison, studios créatifs, construction. Au Canada et en Europe.",
    /** Sur mobile la bande défile : rien n'indique qu'un nom est cliquable. */
    hint: "Chaque nom ouvre le site livré.",
  },

  services: {
    eyebrow: "Nos services",
    title: "Quatre leviers, un même objectif",
    subtitle:
      "Chacun fonctionne seul. Ensemble, ils font venir les clients, les convertissent et vous rendent vos heures.",
    cta: "Voir le détail",
    allCta: "Voir tous les services",
    scrollHint: "Défilez pour explorer",
    clickHint: "Cliquez sur les cartes",
  },

  method: {
    eyebrow: "Notre méthode",
    title: "Tout commence par comprendre",
    subtitle:
      "Quatre étapes, sans jargon. Vous savez toujours où en est votre projet.",
    stepLabel: "Étape",
    stepOf: "sur",
    prev: "Étape précédente",
    next: "Étape suivante",
    steps: [
      {
        n: "01",
        icon: "search",
        title: "Comprendre",
        description:
          "On étudie votre activité, vos clients, vos concurrents et ce qui vous coûte du temps. On en sort un objectif chiffré.",
        specs: [
          { k: "Ce qu'on étudie", v: "Votre activité, vos clients, vos concurrents" },
          { k: "Ce qu'on repère", v: "Ce qui vous coûte du temps" },
          { k: "Ce qui en sort", tag: "Un objectif chiffré" },
        ],
      },
      {
        n: "02",
        icon: "brain",
        title: "Concevoir",
        description:
          "Architecture, parcours, maquettes, plan technique. Vous validez avant la première ligne de code.",
        specs: [
          { k: "Ce qu'on dessine", v: "Architecture, parcours, maquettes" },
          { k: "Ce qu'on planifie", v: "Le plan technique" },
          { k: "Votre feu vert", tag: "Avant la première ligne de code" },
        ],
      },
      {
        n: "03",
        icon: "hammer",
        title: "Construire",
        description:
          "Développement, contenus, intégrations, automatisations. Livré par étapes, avec des points réguliers.",
        specs: [
          {
            k: "Ce qu'on livre",
            v: "Développement, contenus, intégrations, automatisations",
          },
          { k: "Le rythme", v: "Par étapes, avec des points réguliers" },
        ],
      },
      {
        n: "04",
        icon: "trending",
        title: "Faire évoluer",
        description:
          "On mesure, on ajuste, on ajoute. Vos outils grandissent avec votre entreprise.",
        specs: [
          { k: "Le cycle", v: "On mesure, on ajuste, on ajoute" },
          { k: "L'objectif", tag: "Des outils qui grandissent avec vous" },
        ],
      },
    ],
  },

  philosophy: {
    eyebrow: "Notre philosophie",
    title: "Chaque entreprise a un potentiel inexploité",
    body: "Notre rôle : construire les outils qui le libèrent.",
    principles: [
      {
        title: "La qualité plutôt que la quantité",
        description:
          "Peu de projets à la fois, menés à fond. Jamais de chaîne de montage.",
      },
      {
        title: "Le durable plutôt que le temporaire",
        description:
          "Des bases propres, documentées, maintenables. Elles tiennent des années.",
      },
      {
        title: "Une technologie simple à utiliser",
        description:
          "S'il faut trois jours de formation pour s'en servir, l'outil est raté.",
      },
      {
        title: "Des résultats mesurables",
        description:
          "Trafic, demandes, heures gagnées, conversion. Ce qui ne se mesure pas ne s'améliore pas.",
      },
    ],
  },

  values: {
    eyebrow: "Nos valeurs",
    title: "Ce qui guide chaque décision",
    items: [
      {
        icon: "hammer",
        title: "Construire",
        description: "Chaque projet est conçu pour durer.",
      },
      {
        icon: "brain",
        title: "Innover",
        description: "Chercher une meilleure façon de faire, à chaque projet.",
      },
      {
        icon: "handshake",
        title: "Confiance",
        description: "Des relations qui durent plus longtemps que le projet.",
      },
      {
        icon: "trending",
        title: "Impact",
        description: "Une solution qui ne rapporte rien n'a pas lieu d'être.",
      },
      {
        icon: "rocket",
        title: "Évolution",
        description: "Vos outils grandissent au rythme de votre entreprise.",
      },
    ],
  },

  keyFigures: {
    eyebrow: "Chiffres clés",
    title: "Ce sur quoi vous pouvez compter",
    subtitle: "Pas de promesses vagues. Des engagements, en chiffres.",
    items: [
      {
        prefix: "",
        from: 0,
        to: 100,
        suffix: " %",
        label: "sur mesure, jamais de gabarit recyclé",
      },
      {
        prefix: "< ",
        from: 0,
        to: 90,
        suffix: " jours",
        label: "du premier appel à la mise en ligne",
      },
      {
        prefix: "",
        from: 0,
        to: 1,
        suffix: "",
        label: "seul interlocuteur, du début à la fin",
      },
      {
        prefix: "",
        from: 0,
        to: 4,
        suffix: "",
        label: "expertises sous le même toit : web, SEO, automatisation, conseil",
      },
      {
        prefix: "",
        from: 0,
        to: 2,
        suffix: "",
        label: "langues livrées d'office : français et anglais",
      },
      {
        prefix: "",
        from: 9,
        to: 0,
        suffix: "",
        label: "frais caché : un devis fixe validé avant de commencer",
      },
    ],
  },

  faq: {
    eyebrow: "Questions fréquentes",
    title: "Ce qu'on nous demande le plus souvent",
    items: [
      {
        q: "Combien coûte un projet ?",
        a: "Cela dépend du périmètre : un site vitrine, une refonte complète et un système d'automatisation ne se comparent pas. Devis fixe après un premier appel gratuit, jamais de facturation à l'heure qui dérape.",
      },
      {
        q: "Combien de temps faut-il ?",
        a: "Un site vitrine : 3 à 5 semaines. Une refonte avec SEO ou un projet sur mesure : 8 à 12 semaines. Les échéances sont fixées au départ, et tenues.",
      },
      {
        q: "Est-ce que je pourrai modifier mon site moi-même ?",
        a: "Oui. Chaque projet est livré avec une interface simple pour vos textes, vos images et vos pages, plus une session de prise en main. Vous n'êtes jamais prisonnier de votre prestataire.",
      },
      {
        q: "Travaillez-vous à distance ?",
        a: "Oui, partout, en français comme en anglais.",
      },
      {
        q: "Que se passe-t-il après la mise en ligne ?",
        a: "Vous choisissez : on vous remet les clés, ou vous prenez un suivi mensuel, avec hébergement, mises à jour, sécurité, améliorations et rapport de performance.",
      },
    ],
  },

  finalCta: {
    eyebrow: "Prochaine étape",
    title: "Parlons de ce que vous voulez construire",
    subtitle:
      "30 minutes, sans engagement. On regarde votre situation et on vous dit ce qui vaut la peine d'être fait, et ce qui n'en vaut pas la peine.",
    primaryCta: "Démarrer un projet",
    secondaryCta: "Écrire un courriel",
  },

  contact: {
    eyebrow: "Contact",
    title: "Réservons 20 minutes",
    subtitle:
      "Dites-moi en quelques lignes ce qui prend du temps à votre équipe. Je vous réponds pour fixer l'appel.",
    info: {
      emailLabel: "Courriel",
      locationLabel: "Localisation",
      locationValue: "À distance, partout",
      hoursLabel: "Délai de réponse",
      hoursValue: "Moins de 24 h ouvrables",
    },
    form: {
      name: "Nom complet",
      namePlaceholder: "Marie Tremblay",
      email: "Courriel",
      emailPlaceholder: "marie@entreprise.com",
      company: "Entreprise (facultatif)",
      companyPlaceholder: "Nom de votre entreprise",
      subject: "Votre besoin",
      subjectOptions: [
        "Automatiser une tâche précise",
        "Mettre en place un agent IA",
        "Faire le diagnostic de mon équipe",
        "Autre",
      ],
      budget: "Budget envisagé (facultatif)",
      budgetOptions: [
        "Moins de 3 000 $",
        "3 000 $ – 8 000 $",
        "8 000 $ – 20 000 $",
        "Plus de 20 000 $",
        "Je ne sais pas encore",
      ],
      message: "Votre message",
      messagePlaceholder:
        "Quelles tâches reviennent chaque semaine ? Combien de personnes s'en occupent ?",
      submit: "Envoyer la demande",
      submitting: "Envoi en cours…",
      success:
        "Message reçu. Nous revenons vers vous sous un jour ouvrable. Merci !",
      error:
        "L'envoi a échoué. Réessayez ou écrivez-nous directement par courriel.",
      required: "Champ obligatoire",
      invalidEmail: "Adresse courriel invalide",
      selectPlaceholder: "Choisir…",
    },
  },

  servicesIndex: {
    eyebrow: "Services",
    title: "Ce que nous construisons",
    subtitle:
      "Du site vitrine à l'agent IA sur mesure : quatre familles de solutions, une même exigence de qualité.",
  },

  serviceDetail: {
    includedTitle: "Ce que ça comprend",
    outcomesTitle: "Ce que ça change pour vous",
    processTitle: "Comment on procède",
    faqTitle: "Questions fréquentes",
    otherServices: "Autres services",
    backToServices: "Tous les services",
    problemsEyebrow: "Avant / après",
    problemsTitle: "Ce que ça règle",
    beforeLabel: "Aujourd'hui",
    afterLabel: "Après",
  },

  serviceContent: {
    web: {
      icon: "globe",
      name: "Développement Web",
      tagline: "Des sites qui travaillent pour vous",
      short:
        "Un site rapide, clair, qui demande quelque chose au visiteur. Vitrine, plateforme sur mesure ou refonte.",
      bullets: [
        "Sites vitrines",
        "Sites sur mesure",
        "Refonte de sites existants",
        "Optimisation des performances",
      ],
      intro:
        "Un bon site n'est pas un catalogue en ligne : c'est votre meilleur vendeur, disponible en permanence. Nous construisons des sites rapides, clairs et pensés pour l'action, sur des bases techniques modernes que vous gardez pour des années.",
      included: [
        {
          title: "Site vitrine",
          description:
            "Un site élégant et rapide qui présente votre offre et transforme les visiteurs en demandes concrètes.",
        },
        {
          title: "Plateforme sur mesure",
          description:
            "Espace client, réservation, catalogue, tableau de bord : nous développons la fonctionnalité dont votre métier a réellement besoin.",
        },
        {
          title: "Refonte de site existant",
          description:
            "Modernisation du design, de la structure et du contenu, sans perdre votre référencement acquis.",
        },
        {
          title: "Optimisation des performances",
          description:
            "Temps de chargement, Core Web Vitals, accessibilité et affichage mobile passés au peigne fin.",
        },
      ],
      outcomes: [
        "Plus de demandes entrantes à trafic égal",
        "Un site qui charge en moins de deux secondes",
        "Une image professionnelle alignée sur votre positionnement",
        "Une base technique que n'importe quel développeur peut reprendre",
      ],
      process: [
        {
          title: "Cadrage",
          description:
            "Objectifs, cibles, arborescence et inventaire des contenus.",
        },
        {
          title: "Design",
          description:
            "Maquettes desktop et mobile, validées avant développement.",
        },
        {
          title: "Développement",
          description:
            "Intégration, contenus, formulaires, analytics et tests réels.",
        },
        {
          title: "Mise en ligne",
          description:
            "Déploiement, redirections, suivi de performance et formation.",
        },
      ],
      faq: [
        {
          q: "Sur quelle technologie travaillez-vous ?",
          a: "Principalement Next.js et React, hébergés sur des plateformes rapides et fiables. Pour des besoins plus simples, nous proposons aussi des solutions plus légères à administrer.",
        },
        {
          q: "Fournissez-vous les textes et les photos ?",
          a: "Nous pouvons rédiger les textes optimisés pour la conversion et le SEO, et coordonner la photographie. C'est une option, jamais une obligation.",
        },
      ],
      scene: {
        lead: "La plupart des sites que nous reprenons ne sont pas laids : ils sont lents, confus, et ils ne demandent jamais rien au visiteur. Voici ce qui change, bloc par bloc.",
        sceneAlt:
          "Un site se reconstruit bloc par bloc : une page lente et désordonnée devient une page rapide, lisible, construite autour d'une seule action.",
        metricLabel: "Score de performance",
        metricFrom: 34,
        metricTo: 98,
        metricSr: "Score de performance : de 34 à 98 sur 100.",
        problems: [
          {
            before:
              "Huit secondes avant le premier affichage. La plupart des visiteurs n'attendent pas.",
            after:
              "Le contenu s'affiche en moins d'une seconde, même sur un réseau mobile ordinaire.",
          },
          {
            before:
              "Au bout de dix secondes, on ne sait toujours pas ce que vous vendez ni à qui.",
            after:
              "Une promesse claire dès le premier écran, et le reste de la page qui la démontre.",
          },
          {
            before:
              "Sur téléphone, le texte déborde et les boutons sont trop petits pour être touchés.",
            after:
              "Une mise en page pensée pour le pouce d'abord, puis élargie au grand écran.",
          },
        ] satisfies ServiceProblem[],
      },
    },
    seo: {
      icon: "search",
      name: "SEO",
      tagline: "Être trouvé par ceux qui vous cherchent",
      short:
        "Remonter sur les recherches qui comptent : référencement Google, SEO local, Google Business Profile.",
      bullets: [
        "Référencement Google",
        "SEO local",
        "Optimisation Google Business Profile",
        "Analyse concurrentielle",
      ],
      intro:
        "Chaque jour, des gens cherchent exactement ce que vous vendez. Le SEO consiste à faire en sorte qu'ils vous trouvent vous, plutôt que votre concurrent. C'est le canal d'acquisition le plus rentable à long terme : il ne s'arrête pas quand vous arrêtez de payer.",
      included: [
        {
          title: "Audit et stratégie",
          description:
            "Analyse technique, sémantique et concurrentielle, puis feuille de route priorisée par impact.",
        },
        {
          title: "SEO local",
          description:
            "Pages par quartier ou par ville, citations locales, avis clients : dominez votre zone de chalandise.",
        },
        {
          title: "Google Business Profile",
          description:
            "Optimisation complète de votre fiche : catégories, photos, services, publications et gestion des avis.",
        },
        {
          title: "Contenu et structure",
          description:
            "Pages de service, articles utiles et maillage interne construits autour des requêtes qui rapportent.",
        },
      ],
      outcomes: [
        "Un flux régulier de visiteurs qualifiés, sans budget publicitaire",
        "Une présence solide sur les recherches locales et Google Maps",
        "Une visibilité qui vous appartient, contrairement à la publicité louée",
        "Des rapports mensuels lisibles : positions, trafic, appels, demandes",
      ],
      process: [
        {
          title: "Audit",
          description:
            "Diagnostic complet et analyse des concurrents qui vous devancent.",
        },
        {
          title: "Corrections",
          description:
            "Technique, vitesse, structure, balises, données structurées.",
        },
        {
          title: "Contenu",
          description:
            "Production des pages et articles alignés sur l'intention de recherche.",
        },
        {
          title: "Suivi",
          description:
            "Mesure mensuelle, ajustements et nouvelles opportunités.",
        },
      ],
      faq: [
        {
          q: "En combien de temps voit-on des résultats ?",
          a: "Les corrections techniques et la fiche Google donnent souvent des effets en quelques semaines. Pour des positions durables sur des requêtes concurrentielles, comptez 3 à 6 mois de travail suivi.",
        },
        {
          q: "Garantissez-vous la première position ?",
          a: "Non, et méfiez-vous de qui la garantit. Nous garantissons une méthode, de la transparence et des rapports honnêtes sur ce qui progresse et ce qui bloque.",
        },
      ],
      scene: {
        lead: "Vos clients cherchent déjà ce que vous vendez. La question n'est pas de créer la demande, mais d'arrêter de la laisser à vos concurrents.",
        sceneAlt:
          "Une page de résultats de recherche où une entreprise remonte progressivement de la troisième page à la première position.",
        metricLabel: "Mots-clés en première page",
        metricFrom: 2,
        metricTo: 47,
        metricSr: "Mots-clés positionnés en première page : de 2 à 47.",
        problems: [
          {
            before:
              "Vous êtes en troisième page. Trois personnes sur quatre ne dépassent jamais la première.",
            after:
              "Vos pages de service apparaissent sur les requêtes qui déclenchent un appel.",
          },
          {
            before:
              "Sur Google Maps, un concurrent installé à trois rues de vous récupère vos clients du quartier.",
            after:
              "Une fiche complète, alimentée en avis, qui sort dans le trio local.",
          },
          {
            before:
              "Le jour où vous coupez la publicité, le téléphone s'arrête net.",
            after:
              "Une visibilité qui vous appartient et qui continue de travailler sans budget mensuel.",
          },
        ] satisfies ServiceProblem[],
      },
    },
    automation: {
      icon: "bot",
      name: "Automatisation",
      tagline: "Rendez à votre équipe ses heures perdues",
      short:
        "Les tâches répétitives passent en pilote automatique : agents IA, chatbots, vos outils enfin reliés.",
      bullets: [
        "Automatisation des tâches répétitives",
        "Agents IA",
        "Chatbots",
        "Intégration d'outils métiers",
        "Workflows personnalisés",
      ],
      intro:
        "Relances par courriel, saisie de données, devis, rapports, tri des demandes : la plupart des entreprises perdent plusieurs journées par mois sur des tâches qu'une machine ferait mieux. Nous identifions ces tâches et nous les faisons disparaître.",
      included: [
        {
          title: "Automatisation de tâches",
          description:
            "Relances, facturation, transferts de données, rapports récurrents : ça tourne tout seul, en silence.",
        },
        {
          title: "Agents IA",
          description:
            "Des assistants qui trient, résument, rédigent et préparent le travail avant même que vous ouvriez votre boîte de réception.",
        },
        {
          title: "Chatbots",
          description:
            "Un agent qui répond aux questions courantes 24 h/24, qualifie les prospects et prend les rendez-vous.",
        },
        {
          title: "Intégration d'outils",
          description:
            "Vos logiciels enfin connectés entre eux : CRM, comptabilité, agenda, formulaires, tableurs.",
        },
      ],
      outcomes: [
        "Plusieurs heures rendues chaque semaine à votre équipe",
        "Moins d'erreurs de saisie et d'oublis de relance",
        "Des réponses immédiates aux prospects, même la nuit",
        "Une capacité à absorber plus de volume sans embaucher",
      ],
      process: [
        {
          title: "Cartographie",
          description:
            "On liste vos tâches répétitives et on chiffre le temps qu'elles coûtent.",
        },
        {
          title: "Priorisation",
          description:
            "On commence par les automatisations au meilleur rapport gain / effort.",
        },
        {
          title: "Construction",
          description:
            "Développement, connexion des outils, tests sur données réelles.",
        },
        {
          title: "Autonomie",
          description:
            "Documentation, surveillance et formation pour que ça tourne sans nous.",
        },
      ],
      faq: [
        {
          q: "Faut-il changer nos logiciels actuels ?",
          a: "Rarement. Nous partons du principe qu'on connecte l'existant. Changer d'outil n'est proposé que si le vôtre bloque réellement votre croissance.",
        },
        {
          q: "Est-ce que mes données sont en sécurité ?",
          a: "Oui. Nous limitons les accès au strict nécessaire, choisissons des hébergements sérieux et documentons chaque flux de données.",
        },
      ],
      scene: {
        lead: "Personne ne vous a embauché pour recopier des lignes d'un outil à un autre. Voici les heures qu'on vous rend, et comment.",
        sceneAlt:
          "Des tâches répétitives faites à la main se transforment en un flux automatisé qui relie les outils entre eux.",
        metricLabel: "Heures récupérées par mois",
        metricFrom: 0,
        metricTo: 22,
        metricSr: "Heures récupérées chaque mois : de 0 à 22.",
        problems: [
          {
            before:
              "La même information est ressaisie à la main dans trois outils différents.",
            after:
              "Elle est saisie une fois et se propage partout, sans faute de frappe.",
          },
          {
            before:
              "Une demande arrivée le vendredi soir attend le lundi matin pour recevoir une réponse.",
            after:
              "Elle est accusée, qualifiée et orientée dans la minute, à toute heure.",
          },
          {
            before:
              "Les relances et les rapports dépendent de quelqu'un qui pense à les faire.",
            after:
              "Ils partent tout seuls, au bon moment, et vous n'y pensez plus.",
          },
        ] satisfies ServiceProblem[],
      },
    },
    consulting: {
      icon: "target",
      name: "Conseil",
      tagline: "Savoir quoi construire, et dans quel ordre",
      short:
        "Audit, priorités, plan chiffré. On tranche avant que vous ne dépensiez.",
      bullets: [
        "Audit numérique",
        "Stratégie digitale",
        "Optimisation de la conversion",
        "Accompagnement des PME",
      ],
      intro:
        "Le plus coûteux, ce n'est pas de mal construire : c'est de construire la mauvaise chose. Avant d'écrire du code, nous vous aidons à voir clair sur ce qui freine réellement votre croissance et sur l'ordre dans lequel attaquer les chantiers.",
      included: [
        {
          title: "Audit numérique",
          description:
            "État des lieux complet : site, visibilité, outils, processus, expérience client. Avec un plan d'action classé par impact.",
        },
        {
          title: "Stratégie digitale",
          description:
            "Positionnement, canaux d'acquisition, priorités et budget réaliste sur 6 à 12 mois.",
        },
        {
          title: "Optimisation de la conversion",
          description:
            "Analyse des parcours, des points de friction et des messages, puis tests pour transformer plus de visiteurs en clients.",
        },
        {
          title: "Accompagnement PME",
          description:
            "Un partenaire disponible pour arbitrer, cadrer vos prestataires et éviter les mauvais investissements.",
        },
      ],
      outcomes: [
        "Une feuille de route claire au lieu d'une liste d'idées",
        "Des décisions appuyées sur des données, pas sur des intuitions",
        "Un budget investi là où il rapporte le plus",
        "Moins de dépendance aux prestataires et aux modes",
      ],
      process: [
        {
          title: "Découverte",
          description:
            "Entretiens, accès aux données, compréhension de votre modèle économique.",
        },
        {
          title: "Diagnostic",
          description:
            "Analyse des écarts entre votre situation actuelle et vos objectifs.",
        },
        {
          title: "Recommandations",
          description:
            "Plan d'action priorisé, chiffré et réaliste pour vos ressources.",
        },
        {
          title: "Accompagnement",
          description:
            "Suivi de la mise en œuvre, par nous ou par vos équipes.",
        },
      ],
      faq: [
        {
          q: "Peut-on faire seulement l'audit ?",
          a: "Bien sûr. L'audit est un livrable autonome : vous repartez avec un document actionnable, libre à vous de le faire exécuter par qui vous voulez.",
        },
        {
          q: "Travaillez-vous avec nos prestataires actuels ?",
          a: "Oui. Nous jouons souvent le rôle de chef d'orchestre technique auprès d'agences, de freelances ou d'équipes internes.",
        },
      ],
      scene: {
        lead: "Le problème n'est presque jamais le manque d'idées. C'est de ne pas savoir laquelle attaquer en premier, ni ce qu'on accepte de ne pas faire.",
        sceneAlt:
          "Un mur d'idées éparpillées se trie et se réduit à une courte liste de priorités ordonnées.",
        metricLabel: "Priorités retenues sur 40 idées",
        metricFrom: 40,
        metricTo: 6,
        metricSr: "Priorités retenues : 6 chantiers sur 40 idées de départ.",
        problems: [
          {
            before:
              "Quarante idées en réunion, aucune terminée six mois plus tard.",
            after:
              "Six chantiers ordonnés, chiffrés, avec une date et un responsable.",
          },
          {
            before:
              "Les arbitrages se prennent à l'intuition, ou selon qui parle le plus fort.",
            after:
              "Ils s'appuient sur vos chiffres réels : coût d'acquisition, marge, temps passé.",
          },
          {
            before:
              "Chaque prestataire recommande exactement ce qu'il vend, et vous arbitrez seul.",
            after:
              "Un interlocuteur qui n'a rien à vous vendre en aval cadre le travail des autres.",
          },
        ] satisfies ServiceProblem[],
      },
    },
  } satisfies Record<ServiceKey, ServiceContent>,

  footer: {
    tagline:
      "Nous construisons les outils numériques qui font grandir votre entreprise.",
    servicesTitle: "Services",
    studioTitle: "Studio",
    contactTitle: "Contact",
    links: {
      method: "Notre méthode",
      philosophy: "Philosophie",
      values: "Valeurs",
      faq: "Questions fréquentes",
    },
    rights: "Tous droits réservés.",
    location: "À distance, partout",
  },

  notFound: {
    title: "Page introuvable",
    body: "Cette page n'existe pas ou a été déplacée. Reprenons depuis le début.",
    cta: "Retour à l'accueil",
  },
};

/**
 * Les deux champs sont obligatoires. Un champ optionnel ferait diverger la forme
 * des éléments du tableau, ce qui inférerait une union et rendrait en.ts
 * impossible à satisfaire.
 */
export type ServiceProblem = { before: string; after: string };

export type ServiceSceneContent = {
  /** Chapô sous le titre de section. */
  lead: string;
  /** Décrit le visuel pour les lecteurs d'écran : la scène est aria-hidden. */
  sceneAlt: string;
  metricLabel: string;
  /** Entiers uniquement : le compteur passe par Math.round. */
  metricFrom: number;
  metricTo: number;
  /** Phrase déjà formatée, le compteur animé étant invisible à l'assistive tech. */
  metricSr: string;
  /** Exactement trois, la scène et le fallback sont cadencés pour trois. */
  problems: ServiceProblem[];
};

export type ServiceContent = {
  icon: string;
  name: string;
  tagline: string;
  short: string;
  bullets: string[];
  intro: string;
  included: { title: string; description: string }[];
  outcomes: string[];
  process: { title: string; description: string }[];
  faq: { q: string; a: string }[];
  scene: ServiceSceneContent;
};

export type Dictionary = typeof fr;

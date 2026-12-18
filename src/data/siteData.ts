export type Lang = 'fr' | 'ar' | 'en';

export type PageId =
  | 'accueil'
  | 'services'
  | 'realisations'
  | 'apropos'
  | 'temoignages'
  | 'contact';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  idealFor: string;
  delay: string;
  iconKey:
    | 'logo'
    | 'web'
    | 'shop'
    | 'mobile'
    | 'instagram'
    | 'video'
    | 'page';
}

export interface SectorItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'commerce' | 'hotel' | 'car' | 'ecommerce';
  filterKey: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  categoryKey: 'hotels' | 'commerces' | 'auto' | 'ecommerce';
  categoryLabel: string;
  badgeIcon: 'hotel' | 'car' | 'shop' | 'ecommerce';
  client: string;
  location: string;
  resultMetric: string;
  description: string;
  deliverables: string[];
  previewType: 'hotel' | 'car' | 'boutique' | 'ecommerce';
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  sector: string;
  quote: string;
  outcome: string;
  rating: number;
}

export const LOGO_SRC =
  '/assets/aistudio/78a38a38-3017-4696-98d7-6bb8f1982a3a_ba08467a.png';
export const KITE_PHOTO_SRC =
  '/assets/aistudio/pexels-harold-granados-115813190-10028656_38add80f.jpg';
export const BOUTIQUE_PHOTO_SRC =
  '/assets/aistudio/pexels-shkrabaanthony-5264907_fd895dbd.jpg';
export const OYSTER_PHOTO_SRC =
  '/assets/aistudio/_______________________________________d29216a8.jpg';
export const DAKHLA_BAY_SIGN_SRC =
  '/assets/aistudio/Gemini_Generated_Image_90d6f89e0b97ec12_2_7a8d7fb3.jpeg';
export const CARS_4X4_SRC =
  '/assets/aistudio/Gemini_Generated_Image_90d6f89e0b97ec12_1_0c46aa56.jpeg';
export const HOTEL_RIAD_SRC =
  '/assets/aistudio/Gemini_Generated_Image_90d6f89e0b97ec12_7fd4e6f3.jpeg';

export const HERO_BG_SLIDES = [
  { src: DAKHLA_BAY_SIGN_SRC, alt: 'Dakhla Lagoon & Kitesurf' },
  { src: KITE_PHOTO_SRC, alt: 'Kitesurf Dakhla' },
  { src: HOTEL_RIAD_SRC, alt: 'Riad & Hôtel Dakhla' },
  { src: CARS_4X4_SRC, alt: 'Dakhla 4x4 Coast' },
];

export const SOCIAL_ICONS = {
  instagram: '/assets/aistudio/icons8-instagram-48_02d53076.png',
  tiktok: '/assets/aistudio/icons8-tiktok-48_f4545abc.png',
  whatsapp: '/assets/aistudio/icons8-whatsapp-48_013dd74f.png',
  facebook: '/assets/aistudio/icons8-facebook-48_a5ee5709.png',
};

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/dakhla__digital',
  tiktok: 'https://www.tiktok.com/@dakhla.digital',
  facebook: 'https://www.facebook.com/profile.php?id=61596203025515',
  whatsapp: 'https://wa.me/212717566513',
};

export const CONTACT_INFO = {
  phoneDisplay: '+212 7 17 56 65 13',
  phoneRaw: '+212717566513',
  whatsappNumber: '212717566513',
  email: 'contact@dakhla-digital.ma',
  year: '2025',
};

export interface SiteContent {
  nav: {
    accueil: string;
    services: string;
    allServices: string;
    realisations: string;
    apropos: string;
    temoignages: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
  };
  home: {
    locationBadge: string;
    heroBrand1: string;
    heroBrand2: string;
    heroSubtitlePre: string;
    heroSubtitleAccent: string;
    heroDesc: string;
    discoverServices: string;
    watchVideoTop: string;
    watchVideoBottom: string;
    highlight1: string;
    highlight2: string;
    highlight3: string;
    laptopTagline: string;
    laptopBtn: string;
    phoneClients: string;
    phoneLive: string;
    servicesTitlePre: string;
    servicesTitleAccent: string;
    servicesSubtitle: string;
    sectorsTitlePre: string;
    sectorsTitleAccent: string;
    sectorsDesc: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaBtn: string;
  };
  servicesPage: {
    badge: string;
    titlePre: string;
    titleAccent: string;
    lead: string;
    desc: string;
    learnMore: string;
    featuredTitle: string;
    featuredDesc: string;
    featuredBtn: string;
  };
  portfolioPage: {
    badge: string;
    titlePre: string;
    titleAccent: string;
    lead: string;
    desc: string;
    filters: { key: string; label: string }[];
  };
  aboutPage: {
    badge: string;
    titlePre: string;
    lead: string;
    desc: string;
    missionTitle: string;
    missionDesc: string;
    approachTitle: string;
    approachDesc: string;
    whyTitle: string;
    whyPoints: string[];
    stat1Label: string;
    stat2Label: string;
    stat3Label: string;
    ctaBtn: string;
  };
  testimonialsPage: {
    badge: string;
    titlePre: string;
    titleAccent: string;
    desc: string;
    ctaBtn: string;
  };
  contactPage: {
    badge: string;
    titlePre: string;
    titleAccent: string;
    lead: string;
    desc: string;
    agencyLabel: string;
    locationValue: string;
    emailLabel: string;
    phoneLabel: string;
    followUs: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    prefillTemplate: (serviceName: string) => string;
    submitBtn: string;
    whatsappBtn: string;
    whatsappText: string;
    errName: string;
    errEmail: string;
    errMessage: string;
    successTitle: string;
    successText: (name: string, email: string) => string;
    sendAnother: string;
  };
  modals: {
    included: string;
    delayPrefix: string;
    requestQuote: string;
    deliverables: string;
    similarProject: string;
    videoDesc: string;
    videoTags: string[];
    videoPrompt: string;
    videoBtn: string;
    close: string;
  };
  footer: {
    location: string;
    rights: string;
    backToTop: string;
  };
  services: ServiceItem[];
  sectors: SectorItem[];
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
}

export const CONTENT_BY_LANG: Record<Lang, SiteContent> = {
  fr: {
    nav: {
      accueil: 'Accueil',
      services: 'Nos Services',
      allServices: 'Tous nos services (7)',
      realisations: 'Nos Réalisations',
      apropos: 'À Propos',
      temoignages: 'Témoignages',
      contact: 'Contact',
      cta: 'Contactez-nous',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    home: {
      locationBadge: 'Dakhla, Maroc',
      heroBrand1: 'DAKHLA',
      heroBrand2: 'DIGITAL',
      heroSubtitlePre: 'Votre partenaire digital',
      heroSubtitleAccent: 'à Dakhla',
      heroDesc:
        'Nous aidons les commerces et projets à se développer sur Internet pour attirer plus de clients et réussir plus vite.',
      discoverServices: 'Découvrir nos services',
      watchVideoTop: 'Voir notre',
      watchVideoBottom: 'vidéo de présentation',
      highlight1: 'Plus de clients',
      highlight2: 'Une présence forte',
      highlight3: 'Un accompagnement sur mesure',
      laptopTagline: 'Explore. Vivez. Réservez.',
      laptopBtn: 'Découvrir',
      phoneClients: '+240% Clients',
      phoneLive: 'En ligne',
      servicesTitlePre: 'Nos',
      servicesTitleAccent: 'Services',
      servicesSubtitle: 'Une gamme complète de solutions digitales pour votre succès',
      sectorsTitlePre: 'Nous travaillons avec',
      sectorsTitleAccent: 'divers secteurs',
      sectorsDesc:
        'Que vous soyez une entreprise, un commerce ou un projet, DAKHLA DIGITAL vous accompagne dans votre croissance.',
      ctaTitle: 'Prêt à développer votre présence digitale ?',
      ctaSubtitle:
        "Contactez-nous dès aujourd'hui et donnez un nouvel élan à votre activité !",
      ctaBtn: 'Nous contacter',
    },
    servicesPage: {
      badge: 'Nos Services',
      titlePre: 'Nos',
      titleAccent: 'Services',
      lead: 'Boostez votre présence digitale et attirez plus de clients à Dakhla !',
      desc: 'Des solutions sur mesure pour faire rayonner votre activité sur Internet, avec un accompagnement professionnel.',
      learnMore: 'En savoir plus',
      featuredTitle: 'Votre succès notre priorité',
      featuredDesc: 'Démarrez votre projet digital dès maintenant',
      featuredBtn: 'Contactez-nous',
    },
    portfolioPage: {
      badge: 'Nos Réalisations',
      titlePre: 'Nos',
      titleAccent: 'Réalisations',
      lead: 'Des projets concrets, des résultats réels',
      desc: 'Découvrez quelques-unes de nos réalisations à Dakhla et dans tout le Maroc.',
      filters: [
        { key: 'all', label: 'Tous' },
        { key: 'hotels', label: 'Hôtels & Riads' },
        { key: 'commerces', label: 'Commerces' },
        { key: 'auto', label: 'Automobile' },
        { key: 'ecommerce', label: 'E-commerce' },
      ],
    },
    aboutPage: {
      badge: 'À Propos',
      titlePre: 'À Propos de',
      lead: 'Une agence digitale locale, au service de votre croissance.',
      desc: 'Basée à Dakhla, nous accompagnons les entreprises, commerces et projets dans leur transformation digitale, pour une présence en ligne plus forte et plus rentable.',
      missionTitle: 'Notre Mission',
      missionDesc:
        'Vous aider à réussir sur Internet grâce à des solutions digitales innovantes et efficaces.',
      approachTitle: 'Notre Approche',
      approachDesc:
        'Écoute, créativité et résultats pour vous offrir un service sur mesure.',
      whyTitle: 'Pourquoi Nous Choisir ?',
      whyPoints: [
        'Expertise locale & digitale',
        'Accompagnement personnalisé',
        'Résultats concrets',
      ],
      stat1Label: 'Clients satisfaits',
      stat2Label: 'Projets réalisés',
      stat3Label: 'Satisfaction client',
      ctaBtn: 'Démarrer un projet avec nous',
    },
    testimonialsPage: {
      badge: 'Témoignages Clients',
      titlePre: 'Ce que disent',
      titleAccent: 'nos clients',
      desc: 'Des commerces, hôtels, agences de location et marques e-commerce qui nous font confiance à Dakhla et partout au Maroc.',
      ctaBtn: 'Rejoindre nos clients satisfaits',
    },
    contactPage: {
      badge: 'Contact',
      titlePre: 'Contactez-',
      titleAccent: 'nous',
      lead: 'Parlons de votre projet digital à Dakhla !',
      desc: 'Une équipe à votre écoute pour vous conseiller et vous accompagner.',
      agencyLabel: 'Notre Agence',
      locationValue: 'Dakhla, Maroc',
      emailLabel: 'Notre Email',
      phoneLabel: 'Notre Téléphone',
      followUs: 'Suivez-nous',
      namePlaceholder: 'Votre Nom *',
      emailPlaceholder: 'Votre Email *',
      messagePlaceholder: 'Votre Message *',
      prefillTemplate: (s) =>
        `Bonjour DAKHLA DIGITAL, je suis intéressé(e) par : ${s}.`,
      submitBtn: 'Envoyer votre message',
      whatsappBtn: 'Écrivez-nous sur WhatsApp',
      whatsappText:
        'Bonjour DAKHLA DIGITAL, je souhaite discuter de mon projet digital à Dakhla.',
      errName: 'Veuillez saisir votre nom.',
      errEmail: 'Veuillez saisir une adresse email valide.',
      errMessage: 'Veuillez décrire brièvement votre projet (minimum 8 caractères).',
      successTitle: 'Message envoyé avec succès !',
      successText: (n, e) =>
        `Merci ${n}. Notre équipe à Dakhla vous répondra rapidement sur ${e}.`,
      sendAnother: 'Envoyer un autre message',
    },
    modals: {
      included: 'Ce qui est inclus',
      delayPrefix: 'Délai estimé :',
      requestQuote: 'Demander un devis',
      deliverables: 'Livrables du projet',
      similarProject: 'Créer un projet similaire',
      videoDesc:
        "De la création de votre logo jusqu'à la gestion complète de vos réseaux sociaux et boutiques en ligne à Dakhla.",
      videoTags: [
        'Logo & Identité',
        'Sites & E-commerce',
        'Apps Mobiles & Vidéos',
      ],
      videoPrompt: 'Prêt à lancer votre projet à Dakhla ?',
      videoBtn: 'Parlons-en maintenant',
      close: 'Fermer',
    },
    footer: {
      location: 'Dakhla, Maroc',
      rights: '© 2025 DAKHLA DIGITAL. Tous droits réservés.',
      backToTop: 'Remonter en haut',
    },
    services: [
      {
        id: 'logo',
        title: 'Logo',
        shortDesc: 'Une identité visuelle professionnelle',
        fullDesc:
          'Nous concevons des logos mémorables et une identité visuelle complète qui reflètent la personnalité de votre commerce ou entreprise à Dakhla.',
        deliverables: [
          '3 propositions créatives sur mesure',
          'Charte graphique (couleurs & typographies)',
          'Fichiers vectoriels HD (SVG, PDF, PNG transparent)',
          'Déclinaisons réseaux sociaux et enseignes',
        ],
        idealFor: 'Nouveaux projets, commerces locaux, hôtels et marques',
        delay: '3 à 5 jours',
        iconKey: 'logo',
      },
      {
        id: 'site-web',
        title: 'Site Web',
        shortDesc: 'Présentez votre activité en ligne',
        fullDesc:
          'Un site web moderne, rapide et parfaitement adapté au mobile et PC pour présenter vos services, inspirer confiance et recevoir des demandes de clients 24h/24.',
        deliverables: [
          'Design sur mesure responsive mobile & PC',
          'Optimisation SEO locale (Google Dakhla & Maroc)',
          'Intégration WhatsApp direct & Google Maps',
          'Formulaire de contact ou de réservation',
        ],
        idealFor: 'Hôtels, agences de location, restaurants, entreprises',
        delay: '7 à 14 jours',
        iconKey: 'web',
      },
      {
        id: 'boutique-en-ligne',
        title: 'Boutique en Ligne',
        shortDesc: 'Vendez plus sur Internet',
        fullDesc:
          'Transformez vos visiteurs en acheteurs grâce à une boutique e-commerce performante, fluide et connectée aux modes de paiement et de livraison au Maroc.',
        deliverables: [
          'Catalogue produits avec variantes & filtres',
          'Panier fluide et commande en 1 clic / WhatsApp',
          'Paiement à la livraison (COD) ou carte bancaire',
          'Tableau de bord gestion des stocks & commandes',
        ],
        idealFor: 'Commerces, marques locales, artisans et e-commerçants',
        delay: '10 à 18 jours',
        iconKey: 'shop',
      },
      {
        id: 'application-mobile',
        title: 'Application Mobile',
        shortDesc: 'Touchez vos clients partout',
        fullDesc:
          'Développez votre propre application iOS et Android pour fidéliser vos clients, simplifier la réservation ou gérer vos commandes depuis leur smartphone.',
        deliverables: [
          'Interface intuitive iOS & Android',
          'Notifications push & espace client',
          'Système de réservation ou suivi de commande',
          'Publication sur App Store & Google Play',
        ],
        idealFor: 'Hôtels, agences auto, livraison, services touristiques',
        delay: '3 à 6 semaines',
        iconKey: 'mobile',
      },
      {
        id: 'design-instagram',
        title: 'Design Instagram',
        shortDesc: 'Des visuels qui captivent',
        fullDesc:
          'Attirez l’attention dès le premier regard avec un feed Instagram harmonieux, des carrousels percutants et des stories professionnelles à votre image.',
        deliverables: [
          'Templates posts & stories personnalisés',
          'Couvertures Highlights (À la une)',
          'Visuels promotionnels & offres spéciales',
          'Cohérence visuelle adaptée à votre cible',
        ],
        idealFor: 'Boutiques, cafés, riads, marques lifestyle et tourisme',
        delay: '3 à 7 jours',
        iconKey: 'instagram',
      },
      {
        id: 'video-publicitaire',
        title: 'Vidéo Publicitaire',
        shortDesc: 'Faites la différence',
        fullDesc:
          'Des vidéos dynamiques, Reels et spots publicitaires optimisés pour Instagram, TikTok et Facebook Ads afin de multiplier votre visibilité et vos ventes.',
        deliverables: [
          'Scénario & montage dynamique format Reels/TikTok',
          'Motion design, sous-titres et habillage pro',
          'Formats verticaux (9:16) et horizontaux (16:9)',
          'Musique et étalonnage haute qualité',
        ],
        idealFor: 'Lancements de produits, campagnes Ads, hôtels & sports nautiques',
        delay: '4 à 7 jours',
        iconKey: 'video',
      },
      {
        id: 'gestion-de-page',
        title: 'Gestion de Page',
        shortDesc: 'Une page active et performante',
        fullDesc:
          'Confiez-nous la gestion complète de vos réseaux sociaux : calendrier éditorial, création de contenu, publication régulière et campagnes sponsorisées.',
        deliverables: [
          'Calendrier éditorial mensuel complet',
          'Création et publication des posts & Reels',
          'Réponses aux messages & modération',
          'Rapport mensuel de performance & croissance',
        ],
        idealFor: 'Commerçants et gérants qui veulent se concentrer sur leur métier',
        delay: 'Accompagnement mensuel',
        iconKey: 'page',
      },
    ],
    sectors: [
      {
        id: 'commerces',
        title: 'Commerces',
        description: 'Boutiques, showrooms, cafés & commerces de proximité',
        iconKey: 'commerce',
        filterKey: 'commerces',
      },
      {
        id: 'hotels-riads',
        title: 'Hôtels & Riads',
        description: 'Écolodges, hôtels lagon, camps de kitesurf & riads',
        iconKey: 'hotel',
        filterKey: 'hotels',
      },
      {
        id: 'location-voitures',
        title: 'Location de Voitures',
        description: 'Agences de location 4x4, SUV et citadines à Dakhla',
        iconKey: 'car',
        filterKey: 'auto',
      },
      {
        id: 'ecommerce',
        title: 'E-commerce',
        description: 'Vente en ligne locale et expédition dans tout le Maroc',
        iconKey: 'ecommerce',
        filterKey: 'ecommerce',
      },
    ],
    projects: [
      {
        id: 'dakhla-hotel-spa',
        title: 'Dakhla Hotel & Spa',
        subtitle: 'Site Web · Réservation en ligne',
        categoryKey: 'hotels',
        categoryLabel: 'Hôtels & Riads',
        badgeIcon: 'hotel',
        client: 'Dakhla Lagoon Resort & Spa',
        location: 'Dakhla, Maroc',
        resultMetric: '+165% de réservations directes en 4 mois',
        description:
          'Création d’un site vitrine immersif avec moteur de réservation en ligne sans commission, galerie photo de la lagune et connexion WhatsApp instantanée pour les séjours et stages de kitesurf.',
        deliverables: [
          'Site Web multilingue (FR / EN / AR)',
          'Module de réservation & disponibilité',
          'Identité visuelle & charte luxe côtière',
        ],
        previewType: 'hotel',
      },
      {
        id: 'dakhla-car-rental',
        title: 'Dakhla Car Rental',
        subtitle: 'Site Web · Réservation',
        categoryKey: 'auto',
        categoryLabel: 'Automobile',
        badgeIcon: 'car',
        client: 'Dakhla Dunes Mobility',
        location: 'Aéroport & Centre-ville, Dakhla',
        resultMetric: '3x plus de demandes de 4x4 & SUV',
        description:
          'Plateforme de réservation rapide permettant aux voyageurs arrivant à l’aéroport de Dakhla de choisir leur véhicule (4x4, SUV, citadine), les dates et de confirmer en quelques secondes.',
        deliverables: [
          'Catalogue flotte interactif avec tarifs',
          'Calculateur automatique de durée',
          'Confirmation immédiate par WhatsApp',
        ],
        previewType: 'car',
      },
      {
        id: 'boutique-locale-dakhla',
        title: 'Boutique Locale Dakhla',
        subtitle: 'Boutique en Ligne',
        categoryKey: 'commerces',
        categoryLabel: 'Commerces',
        badgeIcon: 'shop',
        client: 'Maison Élégance Dakhla',
        location: 'Boulevard Mohammed V, Dakhla',
        resultMetric: '+210% de trafic en magasin & en ligne',
        description:
          'Digitalisation complète d’une boutique de prêt-à-porter et accessoires : refonte du logo, shooting produits, feed Instagram cohérent et boutique en ligne avec livraison rapide.',
        deliverables: [
          'Boutique en ligne responsive',
          'Pack Design Instagram & Reels',
          'Gestion de page mensuelle',
        ],
        previewType: 'boutique',
      },
      {
        id: 'ecommerce-dakhla',
        title: 'E-commerce Dakhla',
        subtitle: 'Boutique en Ligne',
        categoryKey: 'ecommerce',
        categoryLabel: 'E-commerce',
        badgeIcon: 'ecommerce',
        client: 'Terroir & Mer de Dakhla',
        location: 'Dakhla & Livraison Nationale',
        resultMetric: '+320 commandes mensuelles au Maroc',
        description:
          'Lancement d’une marque e-commerce dédiée aux produits du terroir et de la côte de Dakhla, avec tunnel d’achat optimisé sur mobile et campagnes vidéo publicitaires ciblées.',
        deliverables: [
          'Boutique E-commerce haute conversion',
          'Vidéos publicitaires Meta & TikTok Ads',
          'Système de suivi des commandes',
        ],
        previewType: 'ecommerce',
      },
    ],
    testimonials: [
      {
        id: 't1',
        name: 'Karim Benali',
        role: 'Directeur Général',
        company: 'Dakhla Hotel & Spa',
        sector: 'Hôtels & Riads',
        quote:
          'Avant de travailler avec DAKHLA DIGITAL, nous dépendions uniquement des plateformes tierces. Aujourd’hui notre site attire des clients directs chaque semaine avec une image haut de gamme.',
        outcome: '+165% réservations directes',
        rating: 5,
      },
      {
        id: 't2',
        name: 'Youssef El Amrani',
        role: 'Fondateur',
        company: 'Dakhla Car Rental',
        sector: 'Automobile',
        quote:
          'L’équipe comprend parfaitement le marché de Dakhla. Notre nouveau site de réservation et nos visuels Instagram ont doublé nos demandes dès la première saison touristique.',
        outcome: '3x plus de réservations 4x4',
        rating: 5,
      },
      {
        id: 't3',
        name: 'Salma Idrissi',
        role: 'Gérante',
        company: 'Maison Élégance Dakhla',
        sector: 'Commerces',
        quote:
          'Du logo jusqu’à la gestion complète de notre page Instagram et de la boutique en ligne, tout est carré, rapide et créatif. Nos clientes commandent maintenant depuis tout le Maroc.',
        outcome: '+210% visibilité locale',
        rating: 5,
      },
      {
        id: 't4',
        name: 'Omar Tazi',
        role: 'Co-fondateur',
        company: 'Terroir & Mer Dakhla',
        sector: 'E-commerce',
        quote:
          'Les vidéos publicitaires et la boutique en ligne livrées par DAKHLA DIGITAL ont donné un vrai coup d’accélérateur à nos ventes dès le premier mois.',
        outcome: '+320 commandes / mois',
        rating: 5,
      },
    ],
  },

  ar: {
    nav: {
      accueil: 'الرئيسية',
      services: 'خدماتنا',
      allServices: 'جميع الخدمات (7)',
      realisations: 'أعمالنا',
      apropos: 'من نحن',
      temoignages: 'آراء العملاء',
      contact: 'تواصل معنا',
      cta: 'تواصل معنا',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
    },
    home: {
      locationBadge: 'الداخلة، المغرب',
      heroBrand1: 'DAKHLA',
      heroBrand2: 'DIGITAL',
      heroSubtitlePre: 'شريكك الرقمي',
      heroSubtitleAccent: 'في الداخلة',
      heroDesc:
        'نساعد المحلات التجارية والمشاريع في الداخلة على الظهور باحترافية على الإنترنت لجلب عملاء أكثر وتحقيق نمو أسرع.',
      discoverServices: 'اكتشف خدماتنا',
      watchVideoTop: 'شاهد',
      watchVideoBottom: 'فيديو التعريف',
      highlight1: 'عملاء أكثر',
      highlight2: 'حضور رقمي قوي',
      highlight3: 'مواكبة احترافية مخصصة',
      laptopTagline: 'اكتشف. عِش التجربة. احجز.',
      laptopBtn: 'اكتشف الآن',
      phoneClients: '+240% عملاء',
      phoneLive: 'مباشر',
      servicesTitlePre: 'أبرز',
      servicesTitleAccent: 'خدماتنا',
      servicesSubtitle: 'باقة متكاملة من الحلول الرقمية لنجاح مشروعك',
      sectorsTitlePre: 'نعمل مع',
      sectorsTitleAccent: 'مختلف القطاعات',
      sectorsDesc:
        'سواء كنت صاحب محل تجاري، فندق، وكالة كراء سيارات أو مشروع تجارة إلكترونية، DAKHLA DIGITAL ترافقك في نموك.',
      ctaTitle: 'هل أنت مستعد لتطوير حضورك الرقمي؟',
      ctaSubtitle: 'تواصل معنا اليوم وامنح نشاطك التجاري دفعة قوية نحو النجاح!',
      ctaBtn: 'تواصل معنا',
    },
    servicesPage: {
      badge: 'خدماتنا',
      titlePre: 'جميع',
      titleAccent: 'خدماتنا',
      lead: 'عزّز حضورك الرقمي واجذب المزيد من العملاء في الداخلة!',
      desc: 'حلول رقمية مصممة خصيصاً لإبراز نشاطك التجاري على الإنترنت باحترافية عالية.',
      learnMore: 'اعرف المزيد',
      featuredTitle: 'نجاحك هو أولويتنا',
      featuredDesc: 'ابدأ مشروعك الرقمي معنا الآن',
      featuredBtn: 'تواصل معنا',
    },
    portfolioPage: {
      badge: 'أعمالنا',
      titlePre: 'أبرز',
      titleAccent: 'إنجازاتنا',
      lead: 'مشاريع ملموسة ونتائج حقيقية',
      desc: 'اكتشف نماذج من أعمالنا في الداخلة ومختلف مدن المغرب.',
      filters: [
        { key: 'all', label: 'الكل' },
        { key: 'hotels', label: 'الفنادق والرياضات' },
        { key: 'commerces', label: 'المحلات التجارية' },
        { key: 'auto', label: 'كراء السيارات' },
        { key: 'ecommerce', label: 'التجارة الإلكترونية' },
      ],
    },
    aboutPage: {
      badge: 'من نحن',
      titlePre: 'عن وكالة',
      lead: 'وكالة رقمية محلية بالداخلة في خدمة نمو مشروعك.',
      desc: 'انطلاقاً من مدينة الداخلة، نواكب الشركات والمحلات والمشاريع في تحولها الرقمي لبناء حضور قوي ومربح على الإنترنت.',
      missionTitle: 'مهمتنا',
      missionDesc: 'مساعدتك على النجاح عبر الإنترنت بحلول رقمية مبتكرة وفعالة.',
      approachTitle: 'منهجيتنا',
      approachDesc: 'الاستماع، الإبداع، والتركيز على النتائج لتقديم خدمة مصممة على المقاس.',
      whyTitle: 'لماذا تختارنا؟',
      whyPoints: [
        'خبرة محلية ورقمية متكاملة',
        'مواكبة شخصية ومستمرة',
        'نتائج ملموسة وقابلة للقياس',
      ],
      stat1Label: 'عميل راضٍ',
      stat2Label: 'مشروع منجز',
      stat3Label: 'تقييم رضا العملاء',
      ctaBtn: 'ابدأ مشروعك معنا',
    },
    testimonialsPage: {
      badge: 'آراء العملاء',
      titlePre: 'ماذا يقول',
      titleAccent: 'عملاؤنا',
      desc: 'محلات تجارية، فنادق، وكالات كراء سيارات ومشاريع تجارة إلكترونية تثق بنا في الداخلة والمغرب.',
      ctaBtn: 'انضم إلى عملائنا الناجحين',
    },
    contactPage: {
      badge: 'تواصل معنا',
      titlePre: 'تواصل',
      titleAccent: 'معنا',
      lead: 'لنتحدث عن مشروعك الرقمي في الداخلة!',
      desc: 'فريقنا رهن إشارتك لتقديم الاستشارة ومرافقتك خطوة بخطوة.',
      agencyLabel: 'مقر الوكالة',
      locationValue: 'الداخلة، المغرب',
      emailLabel: 'البريد الإلكتروني',
      phoneLabel: 'رقم الهاتف',
      followUs: 'تابعنا على',
      namePlaceholder: 'الاسم الكامل *',
      emailPlaceholder: 'البريد الإلكتروني *',
      messagePlaceholder: 'رسالتك وتفاصيل المشروع *',
      prefillTemplate: (s) =>
        `السلام عليكم DAKHLA DIGITAL، أنا مهتم بخدمة: ${s}.`,
      submitBtn: 'إرسال الرسالة',
      whatsappBtn: 'راسلنا عبر واتساب',
      whatsappText:
        'السلام عليكم DAKHLA DIGITAL، أرغب في الاستفسار حول مشروعي الرقمي في الداخلة.',
      errName: 'يرجى إدخال اسمك الكامل.',
      errEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      errMessage: 'يرجى كتابة تفاصيل بسيطة عن مشروعك (8 أحرف على الأقل).',
      successTitle: 'تم إرسال رسالتك بنجاح!',
      successText: (n, e) =>
        `شكراً لك ${n}. سيتواصل معك فريقنا في الداخلة قريباً عبر ${e}.`,
      sendAnother: 'إرسال رسالة أخرى',
    },
    modals: {
      included: 'ما الذي تشمله الخدمة',
      delayPrefix: 'المدة التقديرية:',
      requestQuote: 'اطلب عرض سعر',
      deliverables: 'مخرجات المشروع',
      similarProject: 'اطلب مشروعاً مشابهاً',
      videoDesc:
        'من تصميم الشعار والهوية البصرية حتى إدارة صفحاتك وإنشاء موقعك أو متجرك الإلكتروني في الداخلة.',
      videoTags: ['الشعار والهوية', 'المواقع والمتاجر', 'التطبيقات والفيديوهات'],
      videoPrompt: 'هل أنت مستعد لإطلاق مشروعك في الداخلة؟',
      videoBtn: 'تحدث معنا الآن',
      close: 'إغلاق',
    },
    footer: {
      location: 'الداخلة، المغرب',
      rights: '© 2025 DAKHLA DIGITAL. جميع الحقوق محفوظة.',
      backToTop: 'العودة إلى الأعلى',
    },
    services: [
      {
        id: 'logo',
        title: 'تصميم لوغو',
        shortDesc: 'هوية بصرية احترافية',
        fullDesc:
          'نصمم شعاراً احترافياً وهوية بصرية متكاملة تعكس قوة علامتك التجارية وتميّز محلك أو شركتك في الداخلة.',
        deliverables: [
          '3 مقترحات إبداعية مصممة خصيصاً لك',
          'دليل الألوان والخطوط الرسمية',
          'ملفات عالية الجودة (SVG, PDF, PNG شفاف)',
          'نسخ جاهزة لمنصات التواصل واللافتات',
        ],
        idealFor: 'المشاريع الجديدة، المحلات، الفنادق والعلامات التجارية',
        delay: '3 إلى 5 أيام',
        iconKey: 'logo',
      },
      {
        id: 'site-web',
        title: 'موقع إلكتروني',
        shortDesc: 'عرّف بنشاطك على الإنترنت',
        fullDesc:
          'موقع إلكتروني عصري وسريع متوافق مع الهاتف والحاسوب لعرض خدماتك وكسب ثقة العملاء واستقبال الحجوزات على مدار الساعة.',
        deliverables: [
          'تصميم متجاوب بالكامل مع الجوال والحاسوب',
          'تحسين محركات البحث المحلي (Google الداخلة والمغرب)',
          'ربط مباشر مع واتساب وخرائط جوجل',
          'نموذج تواصل أو حجز احترافي',
        ],
        idealFor: 'الفنادق، وكالات السيارات، المطاعم والشركات',
        delay: '7 إلى 14 يوماً',
        iconKey: 'web',
      },
      {
        id: 'boutique-en-ligne',
        title: 'متجر إلكتروني',
        shortDesc: 'ضاعف مبيعاتك عبر الإنترنت',
        fullDesc:
          'حوّل الزوار إلى مشترين عبر متجر إلكتروني متكامل وسريع يدعم الدفع عند الاستلام والطلب عبر واتساب في جميع مدن المغرب.',
        deliverables: [
          'كتالوج منتجات احترافي مع التصنيفات',
          'سلة تسوق سلسة وطلب سريع عبر واتساب',
          'الدفع عند الاستلام أو بالبطاقة البنكية',
          'لوحة تحكم لإدارة المخزون والطلبات',
        ],
        idealFor: 'المحلات التجارية، الحرفيين ومشاريع التجارة الإلكترونية',
        delay: '10 إلى 18 يوماً',
        iconKey: 'shop',
      },
      {
        id: 'application-mobile',
        title: 'تطبيق جوال',
        shortDesc: 'كن قريباً من عملائك دائماً',
        fullDesc:
          'طوّر تطبيقك الخاص على أندرويد وiOS لتسهيل الحجز، تتبع الطلبات، وإرسال الإشعارات الفورية لعملائك.',
        deliverables: [
          'واجهة مستخدم سلسة لنظامي iOS وAndroid',
          'إشعارات فورية وحساب شخصي للعملاء',
          'نظام حجز أو تتبع الطلبات المباشر',
          'النشر على App Store وGoogle Play',
        ],
        idealFor: 'الفنادق، كراء السيارات، خدمات التوصيل والسياحة',
        delay: '3 إلى 6 أسابيع',
        iconKey: 'mobile',
      },
      {
        id: 'design-instagram',
        title: 'تصاميم إنستغرام',
        shortDesc: 'تصاميم تجذب الأنظار',
        fullDesc:
          'اجعل حسابك على إنستغرام يبدو احترافياً ومقنعاً من النظرة الأولى عبر منشورات وستوريات وقوالب متناسقة.',
        deliverables: [
          'قوالب منشورات وستوريات مخصصة',
          'أغلفة الهايلايت (Highlights) الاحترافية',
          'تصاميم العروض والتخفيضات الترويجية',
          'هوية بصرية موحدة ومتناسقة',
        ],
        idealFor: 'المتاجر، المقاهي، الرياضات والعلامات التجارية',
        delay: '3 إلى 7 أيام',
        iconKey: 'instagram',
      },
      {
        id: 'video-publicitaire',
        title: 'فيديو إعلاني',
        shortDesc: 'اصنع الفارق بإعلان احترافي',
        fullDesc:
          'فيديوهات ريلز وإعلانات جذابة مصممة خصيصاً لإنستغرام وتيك توك وفيسبوك لمضاعفة المشاهدات والمبيعات.',
        deliverables: [
          'كتابة السيناريو ومونتاج احترافي للريلز وتيك توك',
          'موشن جرافيك ونصوص توضيحية احترافية',
          'مقاسات عمودية (9:16) وأفقية (16:9)',
          'مؤثرات صوتية وتصحيح ألوان عالي الجودة',
        ],
        idealFor: 'إطلاق المنتجات، الحملات الإعلانية، الفنادق والرياضات البحرية',
        delay: '4 إلى 7 أيام',
        iconKey: 'video',
      },
      {
        id: 'gestion-de-page',
        title: 'إدارة صفحة كاملة',
        shortDesc: 'صفحة نشطة ونتائج مستمرة',
        fullDesc:
          'اترك لنا إدارة صفحاتك على مواقع التواصل الاجتماعي بالكامل: خطة محتوى، تصميم ونشر منتظم، وإدارة الحملات الإعلانية.',
        deliverables: [
          'خطة نشر شهرية متكاملة',
          'تصميم ونشر البوستات والريلز بانتظام',
          'الرد على الرسائل والتعليقات باحترافية',
          'تقرير شهري للأداء والنمو',
        ],
        idealFor: 'أصحاب المشاريع والمحلات الباحثين عن حضور مستمر',
        delay: 'باقة شهرية',
        iconKey: 'page',
      },
    ],
    sectors: [
      {
        id: 'commerces',
        title: 'المحلات التجارية',
        description: 'البوتيكات، المعارض، المقاهي والمتاجر المحلية',
        iconKey: 'commerce',
        filterKey: 'commerces',
      },
      {
        id: 'hotels-riads',
        title: 'الفنادق والرياضات',
        description: 'الفنادق، الإيكولوج، مخيمات الكايت سورف والرياضات',
        iconKey: 'hotel',
        filterKey: 'hotels',
      },
      {
        id: 'location-voitures',
        title: 'كراء السيارات',
        description: 'وكالات كراء سيارات الدفع الرباعي 4x4 والسيارات السياحية',
        iconKey: 'car',
        filterKey: 'auto',
      },
      {
        id: 'ecommerce',
        title: 'التجارة الإلكترونية',
        description: 'البيع عبر الإنترنت والشحن إلى جميع مدن المغرب',
        iconKey: 'ecommerce',
        filterKey: 'ecommerce',
      },
    ],
    projects: [
      {
        id: 'dakhla-hotel-spa',
        title: 'Dakhla Hotel & Spa',
        subtitle: 'موقع إلكتروني · حجز مباشر',
        categoryKey: 'hotels',
        categoryLabel: 'الفنادق والرياضات',
        badgeIcon: 'hotel',
        client: 'Dakhla Lagoon Resort & Spa',
        location: 'الداخلة، المغرب',
        resultMetric: '+165% حجوزات مباشرة خلال 4 أشهر',
        description:
          'تصميم موقع سياحي متكامل مع نظام حجز مباشر بدون عمولات وسيطة، ومعرض صور للبحيرة وربط فوري عبر واتساب.',
        deliverables: [
          'موقع متعدد اللغات (العربية / الفرنسية / الإنجليزية)',
          'نظام حجز ومعرفة التوفر الفوري',
          'هوية بصرية فاخرة',
        ],
        previewType: 'hotel',
      },
      {
        id: 'dakhla-car-rental',
        title: 'Dakhla Car Rental',
        subtitle: 'موقع إلكتروني · نظام حجز',
        categoryKey: 'auto',
        categoryLabel: 'كراء السيارات',
        badgeIcon: 'car',
        client: 'Dakhla Dunes Mobility',
        location: 'مطار الداخلة ووسط المدينة',
        resultMetric: '3 أضعاف طلبات سيارات 4x4 وSUV',
        description:
          'منصة حجز سريعة تتيح للمسافرين اختيار السيارة المناسبة وتاريخ الكراء وتأكيد الطلب في ثوانٍ عبر الموقع أو واتساب.',
        deliverables: [
          'كتالوج تفاعلي للسيارات والأسعار',
          'حاسبة تلقائية لمدة الكراء',
          'تأكيد فوري عبر واتساب',
        ],
        previewType: 'car',
      },
      {
        id: 'boutique-locale-dakhla',
        title: 'Boutique Locale Dakhla',
        subtitle: 'متجر إلكتروني متكامل',
        categoryKey: 'commerces',
        categoryLabel: 'المحلات التجارية',
        badgeIcon: 'shop',
        client: 'Maison Élégance Dakhla',
        location: 'شارع محمد الخامس، الداخلة',
        resultMetric: '+210% زيارات للمحل والمتجر',
        description:
          'رقمنة متجر أزياء محلي بالكامل: تصميم شعار جديد، تنسيق حساب إنستغرام احترافي، وإطلاق متجر إلكتروني سريع.',
        deliverables: [
          'متجر إلكتروني متجاوب',
          'حزمة تصاميم إنستغرام وريلز',
          'إدارة شهرية كاملة للصفحة',
        ],
        previewType: 'boutique',
      },
      {
        id: 'ecommerce-dakhla',
        title: 'E-commerce Dakhla',
        subtitle: 'متجر إلكتروني',
        categoryKey: 'ecommerce',
        categoryLabel: 'التجارة الإلكترونية',
        badgeIcon: 'ecommerce',
        client: 'Terroir & Mer de Dakhla',
        location: 'الداخلة والتوصيل لكل المغرب',
        resultMetric: '+320 طلب شهرياً عبر المغرب',
        description:
          'إطلاق علامة تجارية إلكترونية لمنتجات الداخلة البحرية والمحلية مع صفحة هبوط سريعة وحملات فيديو إعلانية.',
        deliverables: [
          'متجر إلكتروني عالي التحويل',
          'فيديوهات إعلانية لفيسبوك وتيك توك',
          'نظام تتبع الطلبات',
        ],
        previewType: 'ecommerce',
      },
    ],
    testimonials: [
      {
        id: 't1',
        name: 'كريم بنعلي',
        role: 'المدير العام',
        company: 'Dakhla Hotel & Spa',
        sector: 'الفنادق والرياضات',
        quote:
          'قبل العمل مع DAKHLA DIGITAL كنا نعتمد فقط على منصات الحجز الخارجية. اليوم موقعنا يجلب لنا حجوزات مباشرة كل أسبوع بصورة راقية.',
        outcome: '+165% حجوزات مباشرة',
        rating: 5,
      },
      {
        id: 't2',
        name: 'يوسف العمراني',
        role: 'المؤسس',
        company: 'Dakhla Car Rental',
        sector: 'كراء السيارات',
        quote:
          'الفريق يفهم سوق الداخلة جيداً. موقع الحجز الجديد وتصاميم إنستغرام ضاعفت طلباتنا منذ الموسم السياحي الأول.',
        outcome: '3x طلبات سيارات 4x4',
        rating: 5,
      },
      {
        id: 't3',
        name: 'سلمى الإدريسي',
        role: 'مسيرة المحل',
        company: 'Maison Élégance Dakhla',
        sector: 'المحلات التجارية',
        quote:
          'من اللوغو إلى إدارة صفحة إنستغرام والمتجر الإلكتروني، كل شيء منظم وسريع وإبداعي. زبائننا أصبحوا يطلبون من كل مدن المغرب.',
        outcome: '+210% انتشار محلي',
        rating: 5,
      },
      {
        id: 't4',
        name: 'عمر التازي',
        role: 'شريك مؤسس',
        company: 'Terroir & Mer Dakhla',
        sector: 'التجارة الإلكترونية',
        quote:
          'الفيديوهات الإعلانية والمتجر الإلكتروني من تنفيذ DAKHLA DIGITAL أعطتنا دفعة قوية في المبيعات منذ الشهر الأول.',
        outcome: '+320 طلب شهرياً',
        rating: 5,
      },
    ],
  },

  en: {
    nav: {
      accueil: 'Home',
      services: 'Services',
      allServices: 'All Services (7)',
      realisations: 'Portfolio',
      apropos: 'About',
      temoignages: 'Testimonials',
      contact: 'Contact',
      cta: 'Contact Us',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    home: {
      locationBadge: 'Dakhla, Morocco',
      heroBrand1: 'DAKHLA',
      heroBrand2: 'DIGITAL',
      heroSubtitlePre: 'Your digital partner',
      heroSubtitleAccent: 'in Dakhla',
      heroDesc:
        'We help local businesses and projects grow online with a professional presence that attracts more customers and drives faster results.',
      discoverServices: 'Explore our services',
      watchVideoTop: 'Watch our',
      watchVideoBottom: 'showcase video',
      highlight1: 'More customers',
      highlight2: 'Stronger presence',
      highlight3: 'Tailored support',
      laptopTagline: 'Explore. Experience. Book.',
      laptopBtn: 'Discover',
      phoneClients: '+240% Clients',
      phoneLive: 'Live',
      servicesTitlePre: 'Our',
      servicesTitleAccent: 'Services',
      servicesSubtitle: 'A complete suite of digital solutions built for your growth',
      sectorsTitlePre: 'We work across',
      sectorsTitleAccent: 'diverse sectors',
      sectorsDesc:
        'Whether you run a local shop, hotel, car rental agency, or online store, DAKHLA DIGITAL helps you scale.',
      ctaTitle: 'Ready to grow your digital presence?',
      ctaSubtitle: 'Get in touch today and give your business a powerful boost!',
      ctaBtn: 'Contact Us',
    },
    servicesPage: {
      badge: 'Our Services',
      titlePre: 'Our',
      titleAccent: 'Services',
      lead: 'Boost your digital presence and attract more clients in Dakhla!',
      desc: 'Tailored digital solutions to make your business stand out online with dedicated professional support.',
      learnMore: 'Learn more',
      featuredTitle: 'Your success, our priority',
      featuredDesc: 'Launch your digital project with us today',
      featuredBtn: 'Contact Us',
    },
    portfolioPage: {
      badge: 'Portfolio',
      titlePre: 'Our',
      titleAccent: 'Projects',
      lead: 'Concrete projects, measurable results',
      desc: 'Explore a selection of our recent digital work in Dakhla and across Morocco.',
      filters: [
        { key: 'all', label: 'All' },
        { key: 'hotels', label: 'Hotels & Riads' },
        { key: 'commerces', label: 'Retail & Shops' },
        { key: 'auto', label: 'Car Rental' },
        { key: 'ecommerce', label: 'E-commerce' },
      ],
    },
    aboutPage: {
      badge: 'About Us',
      titlePre: 'About',
      lead: 'A local digital agency in Dakhla dedicated to your growth.',
      desc: 'Based in Dakhla, we partner with businesses, shops, and entrepreneurs to build high-converting digital experiences.',
      missionTitle: 'Our Mission',
      missionDesc:
        'Help you succeed online through innovative, results-driven digital solutions.',
      approachTitle: 'Our Approach',
      approachDesc:
        'Active listening, creative craft, and measurable outcomes tailored to your business.',
      whyTitle: 'Why Choose Us?',
      whyPoints: [
        'Local & digital expertise',
        'Personalized 1-on-1 support',
        'Concrete business results',
      ],
      stat1Label: 'Happy clients',
      stat2Label: 'Projects delivered',
      stat3Label: 'Client satisfaction',
      ctaBtn: 'Start a project with us',
    },
    testimonialsPage: {
      badge: 'Testimonials',
      titlePre: 'What our',
      titleAccent: 'clients say',
      desc: 'Shops, hotels, car rental fleets, and e-commerce brands trusting us in Dakhla and across Morocco.',
      ctaBtn: 'Become our next success story',
    },
    contactPage: {
      badge: 'Contact',
      titlePre: 'Contact',
      titleAccent: 'Us',
      lead: "Let's talk about your digital project in Dakhla!",
      desc: 'Our team is ready to advise and support you every step of the way.',
      agencyLabel: 'Our Agency',
      locationValue: 'Dakhla, Morocco',
      emailLabel: 'Our Email',
      phoneLabel: 'Our Phone',
      followUs: 'Follow us',
      namePlaceholder: 'Your Name *',
      emailPlaceholder: 'Your Email *',
      messagePlaceholder: 'Your Message *',
      prefillTemplate: (s) =>
        `Hello DAKHLA DIGITAL, I am interested in: ${s}.`,
      submitBtn: 'Send your message',
      whatsappBtn: 'Message us on WhatsApp',
      whatsappText:
        'Hello DAKHLA DIGITAL, I would like to discuss my digital project in Dakhla.',
      errName: 'Please enter your name.',
      errEmail: 'Please enter a valid email address.',
      errMessage: 'Please tell us briefly about your project (at least 8 characters).',
      successTitle: 'Message sent successfully!',
      successText: (n, e) =>
        `Thank you ${n}. Our team in Dakhla will reply shortly to ${e}.`,
      sendAnother: 'Send another message',
    },
    modals: {
      included: "What's included",
      delayPrefix: 'Estimated timeline:',
      requestQuote: 'Request a quote',
      deliverables: 'Project deliverables',
      similarProject: 'Start a similar project',
      videoDesc:
        'From logo design and branding to full social media management, websites, and online stores in Dakhla.',
      videoTags: ['Logo & Branding', 'Web & E-commerce', 'Mobile Apps & Video'],
      videoPrompt: 'Ready to launch your project in Dakhla?',
      videoBtn: "Let's talk now",
      close: 'Close',
    },
    footer: {
      location: 'Dakhla, Morocco',
      rights: '© 2025 DAKHLA DIGITAL. All rights reserved.',
      backToTop: 'Back to top',
    },
    services: [
      {
        id: 'logo',
        title: 'Logo Design',
        shortDesc: 'A professional brand identity',
        fullDesc:
          'We design memorable logos and complete brand guidelines that reflect the unique identity of your shop or company in Dakhla.',
        deliverables: [
          '3 custom creative concepts',
          'Brand color palette & typography guide',
          'HD vector files (SVG, PDF, transparent PNG)',
          'Social media & storefront signage formats',
        ],
        idealFor: 'New ventures, local shops, hotels, and brands',
        delay: '3 to 5 days',
        iconKey: 'logo',
      },
      {
        id: 'site-web',
        title: 'Website',
        shortDesc: 'Showcase your business online',
        fullDesc:
          'A fast, modern, mobile-friendly website designed to present your services, build trust, and capture inquiries 24/7.',
        deliverables: [
          'Custom responsive design (mobile & desktop)',
          'Local SEO optimization (Dakhla & Morocco)',
          'Direct WhatsApp & Google Maps integration',
          'Lead capture or booking form',
        ],
        idealFor: 'Hotels, car rentals, restaurants, and service firms',
        delay: '7 to 14 days',
        iconKey: 'web',
      },
      {
        id: 'boutique-en-ligne',
        title: 'Online Store',
        shortDesc: 'Sell more across the web',
        fullDesc:
          'Turn visitors into paying customers with a high-converting e-commerce store integrated with Moroccan payment and delivery workflows.',
        deliverables: [
          'Product catalog with filters & variants',
          'Smooth cart & 1-click WhatsApp checkout',
          'Cash on delivery (COD) & card payment support',
          'Inventory & order management dashboard',
        ],
        idealFor: 'Retail stores, artisans, and e-commerce brands',
        delay: '10 to 18 days',
        iconKey: 'shop',
      },
      {
        id: 'application-mobile',
        title: 'Mobile App',
        shortDesc: 'Reach customers anywhere',
        fullDesc:
          'Launch your own iOS & Android app to boost customer loyalty, streamline bookings, or manage deliveries directly on mobile.',
        deliverables: [
          'Intuitive iOS & Android interface',
          'Push notifications & customer accounts',
          'Booking engine or live order tracking',
          'App Store & Google Play publishing support',
        ],
        idealFor: 'Hotels, car rentals, delivery, and tourism',
        delay: '3 to 6 weeks',
        iconKey: 'mobile',
      },
      {
        id: 'design-instagram',
        title: 'Instagram Design',
        shortDesc: 'Visuals that captivate',
        fullDesc:
          'Grab attention from the very first scroll with a cohesive Instagram feed, engaging carousels, and polished story templates.',
        deliverables: [
          'Custom post & story templates',
          'Branded Highlight covers',
          'Promotional & seasonal offer graphics',
          'Consistent visual identity',
        ],
        idealFor: 'Boutiques, cafés, riads, and lifestyle brands',
        delay: '3 to 7 days',
        iconKey: 'instagram',
      },
      {
        id: 'video-publicitaire',
        title: 'Promo Video',
        shortDesc: 'Stand out from the crowd',
        fullDesc:
          'High-impact Reels, TikToks, and ad spots engineered to maximize reach, engagement, and conversions.',
        deliverables: [
          'Scripting & dynamic Reels/TikTok editing',
          'Motion graphics, captions & color grading',
          'Vertical (9:16) & landscape (16:9) exports',
          'Licensed audio & ad-ready cuts',
        ],
        idealFor: 'Product launches, paid ads, hotels & watersports',
        delay: '4 to 7 days',
        iconKey: 'video',
      },
      {
        id: 'gestion-de-page',
        title: 'Page Management',
        shortDesc: 'An active, growing page',
        fullDesc:
          'Let us handle your social media from A to Z: content calendar, graphic & video creation, regular posting, and ad management.',
        deliverables: [
          'Full monthly editorial calendar',
          'Consistent posts & Reels publishing',
          'Inbox & comment community management',
          'Monthly growth & ROI report',
        ],
        idealFor: 'Business owners focused on daily operations',
        delay: 'Monthly retainer',
        iconKey: 'page',
      },
    ],
    sectors: [
      {
        id: 'commerces',
        title: 'Retail & Shops',
        description: 'Boutiques, showrooms, cafés & local stores',
        iconKey: 'commerce',
        filterKey: 'commerces',
      },
      {
        id: 'hotels-riads',
        title: 'Hotels & Riads',
        description: 'Ecolodges, lagoon resorts, kite camps & riads',
        iconKey: 'hotel',
        filterKey: 'hotels',
      },
      {
        id: 'location-voitures',
        title: 'Car Rental',
        description: '4x4, SUV & city car rental agencies in Dakhla',
        iconKey: 'car',
        filterKey: 'auto',
      },
      {
        id: 'ecommerce',
        title: 'E-commerce',
        description: 'Online sales with nationwide delivery across Morocco',
        iconKey: 'ecommerce',
        filterKey: 'ecommerce',
      },
    ],
    projects: [
      {
        id: 'dakhla-hotel-spa',
        title: 'Dakhla Hotel & Spa',
        subtitle: 'Website · Online Booking',
        categoryKey: 'hotels',
        categoryLabel: 'Hotels & Riads',
        badgeIcon: 'hotel',
        client: 'Dakhla Lagoon Resort & Spa',
        location: 'Dakhla, Morocco',
        resultMetric: '+165% direct bookings in 4 months',
        description:
          'Immersive resort website with a commission-free booking flow, lagoon gallery, and instant WhatsApp concierge for stays and kitesurf packages.',
        deliverables: [
          'Multilingual Website (FR / EN / AR)',
          'Availability & booking module',
          'Coastal luxury brand identity',
        ],
        previewType: 'hotel',
      },
      {
        id: 'dakhla-car-rental',
        title: 'Dakhla Car Rental',
        subtitle: 'Website · Fleet Booking',
        categoryKey: 'auto',
        categoryLabel: 'Car Rental',
        badgeIcon: 'car',
        client: 'Dakhla Dunes Mobility',
        location: 'Dakhla Airport & Downtown',
        resultMetric: '3x more 4x4 & SUV inquiries',
        description:
          'Fast vehicle booking platform enabling travelers arriving at Dakhla Airport to select their 4x4 or SUV, pick dates, and confirm in seconds.',
        deliverables: [
          'Interactive fleet catalog with pricing',
          'Automatic rental duration calculator',
          'Instant WhatsApp confirmation',
        ],
        previewType: 'car',
      },
      {
        id: 'boutique-locale-dakhla',
        title: 'Boutique Locale Dakhla',
        subtitle: 'Online Store',
        categoryKey: 'commerces',
        categoryLabel: 'Retail & Shops',
        badgeIcon: 'shop',
        client: 'Maison Élégance Dakhla',
        location: 'Boulevard Mohammed V, Dakhla',
        resultMetric: '+210% store & online traffic',
        description:
          'Complete digital transformation for a fashion boutique: logo redesign, cohesive Instagram visuals, and a mobile-first online store.',
        deliverables: [
          'Responsive online store',
          'Instagram design & Reels pack',
          'Monthly social page management',
        ],
        previewType: 'boutique',
      },
      {
        id: 'ecommerce-dakhla',
        title: 'E-commerce Dakhla',
        subtitle: 'Online Store',
        categoryKey: 'ecommerce',
        categoryLabel: 'E-commerce',
        badgeIcon: 'ecommerce',
        client: 'Terroir & Mer de Dakhla',
        location: 'Dakhla & Nationwide Delivery',
        resultMetric: '+320 monthly orders across Morocco',
        description:
          'Launch of an e-commerce brand showcasing authentic coastal Dakhla products with a mobile-optimized checkout and targeted video ads.',
        deliverables: [
          'High-conversion e-commerce store',
          'Meta & TikTok ad creatives',
          'Order tracking workflow',
        ],
        previewType: 'ecommerce',
      },
    ],
    testimonials: [
      {
        id: 't1',
        name: 'Karim Benali',
        role: 'General Manager',
        company: 'Dakhla Hotel & Spa',
        sector: 'Hotels & Riads',
        quote:
          'Before DAKHLA DIGITAL, we relied solely on third-party booking portals. Now our own website brings direct guests every week with a premium look.',
        outcome: '+165% direct bookings',
        rating: 5,
      },
      {
        id: 't2',
        name: 'Youssef El Amrani',
        role: 'Founder',
        company: 'Dakhla Car Rental',
        sector: 'Car Rental',
        quote:
          'The team truly understands the Dakhla market. Our new booking site and Instagram creatives doubled our inquiries right from the first season.',
        outcome: '3x more 4x4 bookings',
        rating: 5,
      },
      {
        id: 't3',
        name: 'Salma Idrissi',
        role: 'Store Owner',
        company: 'Maison Élégance Dakhla',
        sector: 'Retail & Shops',
        quote:
          'From our logo to full Instagram management and online store, everything is sharp, fast, and creative. Customers now order from across Morocco.',
        outcome: '+210% local visibility',
        rating: 5,
      },
      {
        id: 't4',
        name: 'Omar Tazi',
        role: 'Co-founder',
        company: 'Terroir & Mer Dakhla',
        sector: 'E-commerce',
        quote:
          'The promo videos and online store built by DAKHLA DIGITAL accelerated our sales from month one.',
        outcome: '+320 orders / month',
        rating: 5,
      },
    ],
  },
};

import { siteAssets } from "./assets";

export type NavLink = {
  label: string;
  href: string;
  hasChevron?: boolean;
};

export type MethodTab = {
  id: string;
  title: string;
  text: string;
};

export type ServiceDetailPageContent = {
  slug: string;
  navLabel: string;
  category: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  price: string;
  priceNote: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  highlights: string[];
  details: {
    title: string;
    copy: string;
  }[];
  processTitle: string;
  process: string[];
};

export const brandContent = {
  name: "FOTOECKE Rheine",
  claim: "Passbilder, Portraits, Bewerbungsfotos, Fotoalben und Rahmen im Zentrum von Rheine.",
  contactHref: "tel:+49597117080",
  primaryCta: "Anrufen",
  logo: siteAssets.logoImage
} as const;

export const navigationLinks: NavLink[] = [
  { label: "Passfotos", href: "/passfotos/" },
  { label: "Bewerbung", href: "/bewerbungsfotos/" },
  { label: "Portraits", href: "/portraitfotos/" },
  { label: "Preise", href: "/preise/", hasChevron: true },
  { label: "Kontakt", href: "/kontakt/" }
];

export const heroContent = {
  id: "top",
  badge: "Herrenschreiberstr. 1-3",
  title: "Fotos, die direkt passen",
  copy: "Passbilder sofort, Bewerbungsfotos professionell und Portraits mit ruhiger Beratung im Zentrum von Rheine.",
  image: siteAssets.heroFamilyImage,
  statValue: "15 €",
  statLabel: "E-Passbild komplett",
  statCta: "Passfotos",
  statHref: "/passfotos/",
  cornerTitle: "05971 17080",
  cornerLabel: "Anrufen",
  cornerHref: "tel:+49597117080"
} as const;

export const woodNestHeroContent = {
  id: "woodnest-hero",
  poster: siteAssets.woodNestHeroFotoeckeImage,
  nav: [
    { label: "Passfotos", href: "/passfotos/" },
    { label: "Bewerbung", href: "/bewerbungsfotos/" },
    { label: "Portraits", href: "/portraitfotos/" },
    { label: "Kontakt", href: "/kontakt/" }
  ],
  primaryCta: { label: "Anrufen", href: "tel:+49597117080" },
  headline: ["Fotoecke", "Rheine"],
  subline: "Passbilder, Bewerbungsfotos und Portraits direkt im Studio. Ruhig fotografiert, persönlich beraten und sofort nutzbar.",
  rating: {
    value: "4.7",
    caption: " von 1.800+ Kundinnen und Kunden"
  },
  card: {
    title: ["Fotoecke", "Studio-Termin"],
    dates: ["Heute", "Morgen"],
    checkIn: "Ohne Termin",
    checkOut: "Mo-Fr 9-18 Uhr",
    price: "15 €",
    priceNote: "/Passfoto",
    guests: "1-5 Personen",
    cta: "Jetzt anrufen",
    href: "tel:+49597117080"
  }
} as const;

export const aboutContent = {
  label: "Fotoecke Rheine",
  number: "FR",
  titleLineOne: "Alles rund ums Bild",
  titleLineTwo: "direkt in der Fußgängerzone.",
  mobileCopy: "Passbilder sofort, Portraitshootings mit Zeit und Beratung, Alben und Rahmen für fertige Lieblingsbilder.",
  desktopCopy: "Passbilder sofort, Portraitshootings mit Zeit und Beratung, Alben und Rahmen für fertige Lieblingsbilder.",
  ctaLabel: "Öffnungszeiten",
  ctaHref: "/kontakt/",
  images: [
    {
      src: siteAssets.passfotoCardImage,
      alt: "Digitale E-Passbilder für Ausweis und Reisepass"
    },
    {
      src: siteAssets.portraitImage,
      alt: "Professionelles Portraitfoto aus dem Studio"
    }
  ]
} as const;

export const methodContent = {
  id: "service",
  eyebrow: "Beratung",
  headlineStart: "Vom schnellen Passbild bis zum",
  headlineEnd: "Portrait mit Persönlichkeit.",
  pills: ["Sofortservice", "Shooting und Auswahl"],
  tabs: [
    {
      id: "passbild",
      title: "E-Passbild ohne Termin",
      text: "Für Personalausweis, Reisepass, Führerschein oder Visum. Ihr Bild wird digital ans Bürgeramt übermittelt."
    },
    {
      id: "portrait",
      title: "Portraits mit Ruhe",
      text: "Für Bewerbung, Business, Familie oder Kinder entstehen Bilder, die zur Person und zum Anlass passen."
    }
  ] satisfies MethodTab[],
  cardTitle: "Fotoecke Service",
  cardCopy: "Kurze Wege, klare Beratung und Bilder, die Sie direkt verwenden können.",
  cardLongCopy:
    "In der Fotoecke bekommen Sie schnelle Passbilder genauso wie persönliche Portraits. Für Bewerbungen wählen Sie am Bildschirm aus, für Business-Portraits vereinbaren Sie vorab einen Termin. Bei Familien-, Kinder- und Portraitfotos bleibt genug Zeit für eine Aufnahme, die natürlich wirkt.",
  cardHeadline: "Beratung.\nBild.\nFertig.",
  cardCta: "Kontakt aufnehmen",
  cardHref: "/kontakt/",
  badgeLabel: "Geprüft",
  countTarget: 6,
  countLabel: "Services",
  image: siteAssets.bewerbungImage,
  imageAlt: "Bewerbungsfoto mit blauem Hintergrund"
} as const;

export const metricsContent = {
  id: "metrics",
  items: [
    { value: "15 €", label: "E-Passbild Paket" },
    { value: "9-18 Uhr", label: "Montag bis Freitag" },
    { value: "05971", label: "17080 anrufen" },
    { value: "Zentrum", label: "Rheine" }
  ]
} as const;

export const pricingContent = {
  id: "leistungen",
  eyebrow: "Leistungen",
  title: "Was darf es",
  emphasis: "sein?",
  products: [
    {
      title: "E-Passfotos",
      price: "15 €",
      priceNote: "pro Person",
      list: [
        "Biometrische Aufnahme nach gesetzlichen Vorgaben",
        "Digitale Übermittlung an das Bürgeramt",
        "4 Ausdrucke in 3,5 x 4,5 cm",
        "1 Ausdruck in 7 x 10 cm"
      ],
      description: "Sofort fotografieren, direkt mitnehmen. Mit Passbild-Garantie, falls das Bürgeramt nicht akzeptiert.",
      href: "/passfotos/",
      image: siteAssets.passfotoImage
    },
    {
      title: "Bewerbungsfotos",
      price: "ab 20 €",
      priceNote: "gedruckt",
      list: [
        "Auswahl am Bildschirm",
        "Sofort zum Mitnehmen",
        "4, 8, 12, 16 oder 20 Bilder",
        "Dateien optional auf CD oder USB-Stick"
      ],
      description: "Professionelle Wirkung für Lebenslauf, Profil und Bewerbung. Ruhig fotografiert und sauber bearbeitet.",
      href: "/bewerbungsfotos/",
      image: siteAssets.businessImage
    }
  ],
  bottomProduct: {
    title: "Portraits, Familie, Alben und Rahmen",
    price: "ab 19,50 €",
    description: "Portraitfotos für Menschen, Familien und besondere Anlässe. Passende Alben und Rahmen gibt es direkt im Fachgeschäft.",
    href: "/portraitfotos/",
    image: siteAssets.familieImage
  }
} as const;

export const featuresContent = {
  id: "features",
  headlinePrimary: "Bilder, die direkt nutzbar sind.",
  headlineSecondary: "Fotografiert, geprüft und fertig gedacht.",
  ctaLabel: "Kontakt aufnehmen",
  ctaHref: "/kontakt/",
  cards: [
    {
      eyebrowLeft: "01/",
      eyebrowRight: "Im Studio",
      title: "Sicheres Licht für\nklare Ergebnisse",
      copy: "Passbilder, Portraits und Bewerbungsfotos entstehen mit ruhiger Anleitung und sauberer Lichtsetzung.",
      video: siteAssets.featureStudioSetupVideo,
      videoLabel: "Fotostudio mit Kamera, Licht und neutralem Hintergrund"
    },
    {
      eyebrowLeft: "Fertig gedacht",
      eyebrowRight: "02/",
      title: "Prints, Dateien und Alben an einem Ort",
      copy: "",
      video: siteAssets.featurePrintCounterVideo,
      videoLabel: "Fototheke mit Ausdrucken, Kamera und roten Lichtakzenten"
    },
    {
      eyebrowLeft: "Direkt auswählen",
      eyebrowRight: "03/",
      title: "",
      copy: "Nach dem Shooting wählen Sie Favoriten am Bildschirm aus. Wir beraten, was zum Anlass passt.",
      buttonLabel: "Mehr erfahren",
      buttonHref: "/preise/",
      video: siteAssets.featureSelectionScreenVideo,
      videoLabel: "Bildauswahl am Studio-Bildschirm"
    },
    {
      eyebrowLeft: "Mitnehmen",
      eyebrowRight: "04/",
      title: "",
      copy: "Gerahmte Erinnerungen, Alben und fertige Ausdrucke direkt aus Rheine.",
      video: siteAssets.featureAlbumsFramesVideo,
      videoLabel: "Fotoalben und gerahmte Familienbilder"
    }
  ]
} as const;

export const serviceDetailPages: ServiceDetailPageContent[] = [
  {
    slug: "/passfotos/",
    navLabel: "Passfotos",
    category: "Amtliche Bilder",
    title: "Biometrische E-Passbilder mit Garantie",
    intro:
      "Für Personalausweis, Reisepass, Führerschein, Aufenthaltstitel oder Visum entstehen Passbilder nach den aktuellen Vorgaben.",
    image: siteAssets.passfotoImage,
    imageAlt: "E-Passfoto Motiv für digitale Passbilder",
    imageCaption: "Biometrisch fotografiert und direkt nutzbar.",
    price: "15 €",
    priceNote: "pro Person",
    primaryLabel: "Jetzt anrufen",
    primaryHref: "tel:+49597117080",
    secondaryLabel: "Kontakt & Anfahrt",
    secondaryHref: "/kontakt/",
    highlights: [
      "Digitale Übermittlung an das Bürgeramt",
      "4 Ausdrucke in 3,5 x 4,5 cm",
      "1 Ausdruck in 7 x 10 cm",
      "Kostenlose Wiederholung bei Ablehnung"
    ],
    details: [
      {
        title: "Ohne Termin vorbeikommen",
        copy: "Für Passfotos kommen Sie einfach ins Geschäft. Die Aufnahme ist schnell erledigt und wird vor Ort geprüft."
      },
      {
        title: "Für viele Dokumente geeignet",
        copy: "Die Bilder passen für Ausweis, Reisepass, Führerschein, Kinderausweis, Aufenthaltstitel und viele Visa-Anforderungen."
      },
      {
        title: "Digital und gedruckt",
        copy: "Das Bild wird digital übertragen. Zusätzlich erhalten Sie Ausdrucke auf Fotopapier zum Mitnehmen."
      }
    ],
    processTitle: "So läuft das Passfoto ab",
    process: ["Vorbeikommen", "Biometrisch fotografieren", "Bild prüfen", "Digital senden und Ausdrucke mitnehmen"]
  },
  {
    slug: "/bewerbungsfotos/",
    navLabel: "Bewerbungsfotos",
    category: "Berufliche Bilder",
    title: "Bewerbungsfotos mit Aussagekraft",
    intro:
      "Für Lebenslauf, Profil und Bewerbung entstehen Bilder mit sauberem Licht, ruhiger Beratung und passender Wirkung.",
    image: siteAssets.businessImage,
    imageAlt: "Business-Portrait aus dem Studio",
    imageCaption: "Professionell fotografiert, direkt auswählbar.",
    price: "ab 20 €",
    priceNote: "gedruckt",
    primaryLabel: "Termin anfragen",
    primaryHref: "tel:+49597117080",
    secondaryLabel: "Preise ansehen",
    secondaryHref: "/preise/",
    highlights: [
      "Auswahl direkt am Bildschirm",
      "Sofort zum Mitnehmen",
      "4, 8, 12, 16 oder 20 Bilder",
      "Dateien optional auf CD oder USB-Stick"
    ],
    details: [
      {
        title: "Der erste Eindruck sitzt",
        copy: "Kleidung, Haltung, Licht und Ausdruck werden so abgestimmt, dass das Foto zum beruflichen Ziel passt."
      },
      {
        title: "Auswahl mit Beratung",
        copy: "Nach der Aufnahme wählen Sie die Favoriten direkt am Bildschirm aus und bekommen eine klare Einschätzung."
      },
      {
        title: "Gedruckt oder digital",
        copy: "Sie können die Fotos gedruckt mitnehmen. Digitale Dateien sind optional erhältlich."
      }
    ],
    processTitle: "So entstehen Bewerbungsfotos",
    process: ["Kurz besprechen", "Fotografieren", "Favoriten auswählen", "Prints oder Dateien mitnehmen"]
  },
  {
    slug: "/portraitfotos/",
    navLabel: "Portraits",
    category: "Persönliche Bilder",
    title: "Portraitfotos mit Stil",
    intro:
      "Für Sie selbst, die Familie oder besondere Lebensmomente entstehen Bilder, die natürlich wirken und lange Freude machen.",
    image: siteAssets.familieImage,
    imageAlt: "Familienfoto aus dem Fotostudio",
    imageCaption: "Portraits, Familienbilder und Erinnerungen.",
    price: "ab 19,50 €",
    priceNote: "je nach Motiv",
    primaryLabel: "Shooting anfragen",
    primaryHref: "tel:+49597117080",
    secondaryLabel: "Kontakt & Anfahrt",
    secondaryHref: "/kontakt/",
    highlights: [
      "Portraits für Einzelpersonen",
      "Familien- und Kinderfotos",
      "Babybauchfotos als Erinnerung",
      "Alben und Rahmen direkt im Geschäft"
    ],
    details: [
      {
        title: "Bilder mit Ruhe",
        copy: "Bei Portraits zählt nicht nur Technik. Es bleibt Zeit für Ausdruck, Haltung und einen natürlichen Moment."
      },
      {
        title: "Für Geschenk und Erinnerung",
        copy: "Ob als Gutschein, Familienbild oder persönliches Portrait: Das Shooting wird passend zum Anlass geplant."
      },
      {
        title: "Fertig gedacht",
        copy: "Auf Wunsch bekommen Sie nicht nur das Foto, sondern auch passende Rahmen und Alben direkt vor Ort."
      }
    ],
    processTitle: "So läuft ein Portrait ab",
    process: ["Anlass klären", "Ruhig fotografieren", "Lieblingsbild auswählen", "Print, Datei oder Rahmen abstimmen"]
  }
];

export const ctaContent = {
  title: "Rufen Sie an oder kommen Sie direkt vorbei.",
  image: siteAssets.heroFamilyImage,
  primaryLabel: "Anrufen",
  primaryHref: "tel:+49597117080",
  secondaryLabel: "Kontakt & Anfahrt",
  secondaryHref: "/kontakt/"
} as const;

export const footerContent = {
  brand: brandContent.name,
  logo: brandContent.logo,
  copy: brandContent.claim,
  columns: [
    {
      title: "Angebote",
      href: "/passfotos/",
      links: [
        { label: "Passfotos", href: "/passfotos/" },
        { label: "Bewerbungsfotos", href: "/bewerbungsfotos/" },
        { label: "Business-Portrait", href: "/business-portrait/" },
        { label: "Familienfotos", href: "/familienfotos/" }
      ]
    },
    {
      title: "Service",
      href: "/preise/",
      links: [
        { label: "Preise", href: "/preise/" },
        { label: "Alben und Rahmen", href: "/alben-und-rahmen/" },
        { label: "Öffnungszeiten", href: "/kontakt/" },
        { label: "05971 17080", href: "tel:+49597117080" }
      ]
    },
    {
      title: "Kontakt",
      href: "/kontakt/",
      links: [
        { label: "Herrenschreiberstr. 1-3", href: "/kontakt/" },
        { label: "48431 Rheine", href: "/kontakt/" },
        { label: "Impressum", href: "/impressum/" },
        { label: "Datenschutz", href: "/datenschutz/" }
      ]
    }
  ]
} as const;

export const haulFooterContent = {
  brand: brandContent.name,
  logo: brandContent.logo,
  backgroundImage: siteAssets.woodNestHeroFotoeckeImage,
  columns: [
    {
      title: "Angebote",
      links: [
        { label: "Passfotos", href: "/passfotos/" },
        { label: "Bewerbungsfotos", href: "/bewerbungsfotos/" },
        { label: "Portraits", href: "/portraitfotos/" },
        { label: "Preise", href: "/preise/" }
      ]
    },
    {
      title: "Service",
      links: [
        { label: "Ohne Termin", href: "/passfotos/" },
        { label: "Öffnungszeiten", href: "/kontakt/" },
        { label: "Anfahrt", href: "/kontakt/" }
      ]
    },
    {
      title: "Rechtliches",
      links: [
        { label: "Impressum", href: "/impressum/" },
        { label: "Datenschutz", href: "/datenschutz/" }
      ]
    }
  ],
  actions: [
    { label: "Jetzt anrufen", href: "tel:+49597117080", icon: "phone", variant: "primary" },
    { label: "Kontakt & Anfahrt", href: "/kontakt/", icon: "mapPin", variant: "secondary" }
  ],
  bottomLinks: [
    { label: "Impressum", href: "/impressum/" },
    { label: "Datenschutz", href: "/datenschutz/" }
  ],
  copyright: "© Fotoecke Rheine 2026"
} as const;

export const studioFooterContent = {
  id: "studio-footer",
  heading: "Bild, Beratung, fertig.",
  primaryAction: {
    label: "Jetzt anrufen",
    href: "tel:+49597117080"
  },
  secondaryAction: {
    label: "Anfahrt ansehen",
    href: "/kontakt/"
  },
  menus: [
    {
      title: "Angebote",
      links: [
        { label: "Passfotos", href: "/passfotos/" },
        { label: "Bewerbungsfotos", href: "/bewerbungsfotos/" },
        { label: "Portraits", href: "/portraitfotos/" },
        { label: "Preise", href: "/preise/" }
      ]
    },
    {
      title: "Kontakt",
      links: [
        { label: "Herrenschreiberstr. 1-3", href: "/kontakt/" },
        { label: "Mo-Fr 9-18 Uhr", href: "/kontakt/" },
        { label: "05971 17080", href: "tel:+49597117080" },
        { label: "Datenschutz", href: "/datenschutz/" }
      ]
    }
  ],
  copyright: "© Fotoecke Rheine 2026"
} as const;

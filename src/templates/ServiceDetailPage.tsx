import { useEffect } from "react";

import { serviceDetailPages, type ServiceDetailPageContent } from "../lib/content";
import { CtaSection } from "../sections/CtaSection";
import type { CtaSectionContent } from "../sections/CtaSection";
import { FeaturesSection } from "../sections/FeaturesSection";
import { FooterSection } from "../sections/FooterSection";
import { MethodSection } from "../sections/MethodSection";
import type { MethodSectionContent } from "../sections/MethodSection";
import { MetricsSection } from "../sections/MetricsSection";
import type { MetricsSectionContent } from "../sections/MetricsSection";
import { PricingSection } from "../sections/PricingSection";
import type { PricingSectionContent } from "../sections/PricingSection";

export type ServiceDetailPageProps = {
  page: ServiceDetailPageContent;
  pages?: ServiceDetailPageContent[];
};

const detailHeroCopy = {
  "/passfotos/": {
    headline: ["Passfotos", "Rheine"],
    kicker: "AMTLICHE BILDER",
    shortCopy: "Biometrisch geprüft und sofort für Ausweis oder Reisepass bereit.",
    rightCopy:
      "Passbilder entstehen direkt im Geschäft. Aufnahme, Prüfung, digitale Übermittlung und Ausdrucke sind in einem kurzen Besuch erledigt.",
    wordList: "Ausweis Reisepass Führerschein\nVisum Bürgeramt Sofort",
    bottomCopy: "Schnell fotografiert, biometrisch geprüft und direkt nutzbar.",
    secondStatValue: "Sofort",
    secondStatLabel: "ohne Termin"
  },
  "/bewerbungsfotos/": {
    headline: ["Bewerbung", "Fotos"],
    kicker: "BERUFLICHE BILDER",
    shortCopy: "Ruhiges Licht, klare Beratung und ein Bild mit Wirkung.",
    rightCopy:
      "Für Lebenslauf, Profil und Bewerbung stimmen wir Haltung, Ausdruck und Format so ab, dass das Foto zum beruflichen Ziel passt.",
    wordList: "Lebenslauf Profil Bewerbung\nAuswahl Licht Ausdruck",
    bottomCopy: "Professionell fotografiert, gemeinsam ausgewählt und sofort vorbereitet.",
    secondStatValue: "Auswahl",
    secondStatLabel: "am Bildschirm"
  },
  "/portraitfotos/": {
    headline: ["Portraits", "Rheine"],
    kicker: "PERSÖNLICHE BILDER",
    shortCopy: "Portraits, Familienbilder und Erinnerungen mit ruhiger Beratung.",
    rightCopy:
      "Für Einzelpersonen, Familien und besondere Anlässe entsteht ein Bild, das natürlich wirkt und als Print, Datei oder Geschenk funktioniert.",
    wordList: "Familie Portrait Babybauch\nPrint Datei Rahmen",
    bottomCopy: "Für Menschen, Erinnerungen und Bilder, die gern bleiben.",
    secondStatValue: "Beratung",
    secondStatLabel: "vor Ort"
  }
} as const;

function getDetailHero(page: ServiceDetailPageContent) {
  return detailHeroCopy[page.slug as keyof typeof detailHeroCopy] ?? detailHeroCopy["/passfotos/"];
}

function createDetailMetricsContent(page: ServiceDetailPageContent): MetricsSectionContent {
  return {
    id: "detail-kurzinfo",
    items: [
      { value: page.price, label: page.priceNote },
      { value: "Rheine", label: "Herrenschreiberstr. 1-3" },
      { value: "05971", label: "17080 anrufen" },
      { value: "9-18 Uhr", label: "Montag bis Freitag" }
    ]
  };
}

function createDetailMethodContent(page: ServiceDetailPageContent): MethodSectionContent {
  const hero = getDetailHero(page);
  const [firstDetail, secondDetail] = page.details;

  return {
    id: "detail-service",
    eyebrow: page.category,
    headlineStart: "Alles Wichtige zu",
    headlineEnd: page.navLabel,
    pills: [page.highlights[0] ?? "Beratung vor Ort", page.highlights[1] ?? "Sofort nutzbar"],
    tabs: [
      {
        id: "enthalten",
        title: "Das ist enthalten",
        text: page.highlights.join(" ")
      },
      {
        id: "beratung",
        title: firstDetail?.title ?? "Beratung",
        text: firstDetail?.copy ?? page.intro
      },
      {
        id: "auswahl",
        title: secondDetail?.title ?? "Auswahl",
        text: secondDetail?.copy ?? hero.rightCopy
      }
    ],
    cardTitle: page.navLabel,
    cardCopy: page.intro,
    cardLongCopy: page.details.map((item) => `${item.title}: ${item.copy}`).join(" "),
    cardHeadline: "Bild.\nBeratung.\nFertig.",
    cardCta: page.primaryLabel,
    cardHref: page.primaryHref,
    badgeLabel: hero.secondStatValue,
    countTarget: page.process.length,
    countLabel: "Schritte",
    image: page.image,
    imageAlt: page.imageAlt
  };
}

function createDetailPricingContent(page: ServiceDetailPageContent, pages: ServiceDetailPageContent[]): PricingSectionContent {
  const related = pages.filter((item) => item.slug !== page.slug);
  const products = [page, ...related].slice(0, 2);
  const bottomProduct = [page, ...related].find((item) => !products.some((product) => product.slug === item.slug)) ?? page;

  return {
    id: "detail-angebote",
    eyebrow: "Mehr erfahren",
    title: "Passende",
    emphasis: "Angebote",
    products: products.map((item) => ({
      title: item.navLabel,
      price: item.price,
      priceNote: item.priceNote,
      list: item.highlights,
      description: item.intro,
      href: item.slug,
      image: item.image
    })),
    bottomProduct: {
      title: bottomProduct.title,
      price: bottomProduct.price,
      description: bottomProduct.intro,
      href: bottomProduct.slug,
      image: bottomProduct.image
    }
  };
}

function createDetailCtaContent(page: ServiceDetailPageContent): CtaSectionContent {
  return {
    title: page.primaryLabel === "Jetzt anrufen" ? "Kommen Sie direkt vorbei oder rufen Sie kurz an." : "Rufen Sie an und stimmen Sie den passenden Termin ab.",
    image: page.image,
    primaryLabel: page.primaryLabel,
    primaryHref: page.primaryHref,
    secondaryLabel: page.secondaryLabel,
    secondaryHref: page.secondaryHref
  };
}

export function ServiceDetailPage({ page, pages = serviceDetailPages }: ServiceDetailPageProps) {
  useEffect(() => {
    document.title = `${page.navLabel} - Fotoecke Rheine`;
  }, [page.navLabel]);

  return (
    <main className="service-detail-page">
      <FeaturesSection />
      <MetricsSection content={createDetailMetricsContent(page)} />
      <MethodSection content={createDetailMethodContent(page)} />
      <PricingSection content={createDetailPricingContent(page, pages)} />
      <CtaSection content={createDetailCtaContent(page)} />
      <FooterSection />
    </main>
  );
}

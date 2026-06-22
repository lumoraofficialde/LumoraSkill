import { AboutSection } from "./AboutSection";
import { BehindLensBlogSection } from "./BehindLensBlogSection";
import { CtaSection } from "./CtaSection";
import { FeaturesSection } from "./FeaturesSection";
import { FooterSection } from "./FooterSection";
import { HaulFooterSection } from "./HaulFooterSection";
import { HeroSection } from "./HeroSection";
import { MethodSection } from "./MethodSection";
import { MetricsSection } from "./MetricsSection";
import { PricingSection } from "./PricingSection";
import { StudioFooterSection } from "./StudioFooterSection";
import { WoodNestHeroSection } from "./WoodNestHeroSection";

export const sectionRegistry = {
  woodnestHero: {
    label: "WoodNest Hero",
    description: "Fullscreen-Hero nach WoodNest-Pattern mit generiertem Fotoecke-Video und Reservierungskarte.",
    Component: WoodNestHeroSection
  },
  hero: {
    label: "Hero",
    description: "Erste Bildschirmhöhe mit Navigation, Hauptversprechen, Bildwelt und CTA-Overlays.",
    Component: HeroSection
  },
  haulFooter: {
    label: "Brand Footer",
    description: "Seitenbezogener Footer mit echter Navigation, passenden CTAs und genau einer statischen Hintergrund-Bildfläche.",
    Component: HaulFooterSection
  },
  about: {
    label: "Methode Intro",
    description: "Editoriale Einordnung mit zwei Bildflächen und Öffnungszeiten-CTA.",
    Component: AboutSection
  },
  behindLensBlog: {
    label: "Fotoecke Ratgeber",
    description: "Fotoecke-Ratgeber mit Supabase-Datenquelle, Featured-Video und dreiteiligem Studio-Grid.",
    Component: BehindLensBlogSection
  },
  method: {
    label: "Methode Detail",
    description: "Interaktive Methode-Section mit Tabs, Kartenlogik und Bildpanel.",
    Component: MethodSection
  },
  metrics: {
    label: "Metriken",
    description: "Kurze Kennzahlenleiste für Preise, Öffnungszeiten und Kontakt.",
    Component: MetricsSection
  },
  pricing: {
    label: "Programme",
    description: "Angebotskarten für Passfotos, Bewerbungsfotos und Portraits.",
    Component: PricingSection
  },
  features: {
    label: "Features",
    description: "Vierteilige Feature-Section mit nischig generierten Fotoecke-Medien.",
    Component: FeaturesSection
  },
  cta: {
    label: "CTA",
    description: "Große Abschluss-Section mit Hintergrundbild und zwei Handlungsoptionen.",
    Component: CtaSection
  },
  footer: {
    label: "Footer",
    description: "Footer mit Spaltennavigation und rechtlichen Links.",
    Component: FooterSection
  },
  studioFooter: {
    label: "Studio Footer",
    description: "Großer Footer nach Card-Pattern mit Fotoecke-Aktionen und Linkspalten.",
    Component: StudioFooterSection
  }
} as const;

export type SectionKey = keyof typeof sectionRegistry;

export const defaultLandingSectionOrder: SectionKey[] = [
  "woodnestHero",
  "about",
  "method",
  "metrics",
  "pricing",
  "features",
  "behindLensBlog",
  "cta",
  "haulFooter"
];

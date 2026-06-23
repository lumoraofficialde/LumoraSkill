export type SiteAssetKind = "image" | "video";

export type SiteAsset = {
  src: string;
  kind: SiteAssetKind;
  role: string;
  customerSpecific: boolean;
};

const placeholderAsset = (fileName: string) => `/assets/placeholders/${fileName}`;

export const siteAssetManifest = {
  brandLogo: {
    src: placeholderAsset("brand-mark.svg"),
    kind: "image",
    role: "Neutral brand mark fallback",
    customerSpecific: false
  },
  heroPrimary: {
    src: placeholderAsset("hero-primary.svg"),
    kind: "image",
    role: "Primary hero media fallback",
    customerSpecific: false
  },
  heroFooter: {
    src: placeholderAsset("footer-background.svg"),
    kind: "image",
    role: "Single footer background fallback",
    customerSpecific: false
  },
  documentPhoto: {
    src: placeholderAsset("document-photo.svg"),
    kind: "image",
    role: "Document or service proof fallback",
    customerSpecific: false
  },
  portraitPrimary: {
    src: placeholderAsset("portrait-primary.svg"),
    kind: "image",
    role: "Portrait or people-focused fallback",
    customerSpecific: false
  },
  productDetail: {
    src: placeholderAsset("product-detail.svg"),
    kind: "image",
    role: "Product or offer card fallback",
    customerSpecific: false
  },
  studioFeature: {
    src: placeholderAsset("studio-feature.svg"),
    kind: "image",
    role: "Feature media fallback for process or workspace",
    customerSpecific: false
  },
  printFeature: {
    src: placeholderAsset("print-feature.svg"),
    kind: "image",
    role: "Feature media fallback for product delivery",
    customerSpecific: false
  },
  selectionFeature: {
    src: placeholderAsset("selection-feature.svg"),
    kind: "image",
    role: "Feature media fallback for consultation or selection",
    customerSpecific: false
  },
  memoryFeature: {
    src: placeholderAsset("memory-feature.svg"),
    kind: "image",
    role: "Feature media fallback for finished work",
    customerSpecific: false
  }
} satisfies Record<string, SiteAsset>;

export const requiredCustomerAssetSlots = [
  "brandLogo",
  "heroPrimary",
  "heroFooter",
  "documentPhoto",
  "portraitPrimary",
  "productDetail",
  "studioFeature",
  "printFeature",
  "selectionFeature",
  "memoryFeature"
] as const;

export const siteAssets = {
  albumImage: siteAssetManifest.memoryFeature.src,
  babyImage: siteAssetManifest.portraitPrimary.src,
  bewerbungImage: siteAssetManifest.portraitPrimary.src,
  businessImage: siteAssetManifest.portraitPrimary.src,
  familieImage: siteAssetManifest.memoryFeature.src,
  featureAlbumsFramesVideo: siteAssetManifest.memoryFeature.src,
  featurePrintCounterVideo: siteAssetManifest.printFeature.src,
  featureSelectionScreenVideo: siteAssetManifest.selectionFeature.src,
  featureStudioSetupVideo: siteAssetManifest.studioFeature.src,
  heroFamilyImage: siteAssetManifest.heroPrimary.src,
  logoImage: siteAssetManifest.brandLogo.src,
  passfotoCardImage: siteAssetManifest.documentPhoto.src,
  passfotoImage: siteAssetManifest.documentPhoto.src,
  portraitImage: siteAssetManifest.portraitPrimary.src,
  woodNestHeroImage: siteAssetManifest.heroFooter.src
} as const;

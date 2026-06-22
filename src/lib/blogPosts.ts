import { supabase } from "./supabase";
import { siteAssets } from "./assets";

export type BlogPostType = "featured" | "standard";

export type BlogPost = {
  type: BlogPostType;
  badge: string | null;
  title: string;
  description: string | null;
  author: string | null;
  category: string;
  category_color: string;
  media_url: string;
  display_order: number;
};

export const fallbackBlogPosts: BlogPost[] = [
  {
    type: "featured",
    badge: "Aktuell wichtig",
    title: "E-Passbild: digital ans Amt",
    description:
      "Wir fotografieren biometrisch, prüfen das Bild vor Ort und übertragen es digital an das Bürgeramt. Ausdrucke bekommen Sie direkt dazu.",
    author: "Fotoecke Rheine",
    category: "Passfotos",
    category_color: "#c20012",
    media_url: siteAssets.featureStudioSetupVideo,
    display_order: 1
  },
  {
    type: "standard",
    badge: null,
    title: "Bewerbungsfotos mit ruhigem Licht",
    description: null,
    author: null,
    category: "Bewerbung",
    category_color: "#252b4c",
    media_url: siteAssets.featurePrintCounterVideo,
    display_order: 2
  },
  {
    type: "standard",
    badge: null,
    title: "Auswahl direkt am Bildschirm",
    description: null,
    author: null,
    category: "Beratung",
    category_color: "#6f7378",
    media_url: siteAssets.featureSelectionScreenVideo,
    display_order: 3
  },
  {
    type: "standard",
    badge: null,
    title: "Portraits, Alben und Rahmen",
    description: null,
    author: null,
    category: "Portrait",
    category_color: "#7d1a4a",
    media_url: siteAssets.featureAlbumsFramesVideo,
    display_order: 4
  }
];

export async function fetchBlogPosts() {
  if (!supabase) {
    return fallbackBlogPosts;
  }

  const { data, error } = await supabase
    .from("blog_posts")
    .select("type,badge,title,description,author,category,category_color,media_url,display_order")
    .order("display_order", { ascending: true });

  if (error || !data?.length) {
    return fallbackBlogPosts;
  }

  return data as BlogPost[];
}

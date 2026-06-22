import { serviceDetailPages } from "./lib/content";
import { currentRoutePath } from "./lib/routing";
import { LandingPage } from "./templates/LandingPage";
import { SectionRoutePage } from "./templates/SectionRoutePage";
import { ServiceDetailPage } from "./templates/ServiceDetailPage";
import type { SectionKey } from "./sections";

const sectionRoutes: Record<string, { sections: SectionKey[]; targetId?: string; title: string }> = {
  "/preise/": { sections: ["pricing", "cta", "footer"], targetId: "leistungen", title: "Preise - Fotoecke Rheine" },
  "/kontakt/": { sections: ["cta", "footer"], targetId: "kontakt", title: "Kontakt - Fotoecke Rheine" }
};

export default function App() {
  const currentPath = currentRoutePath();
  const servicePage = serviceDetailPages.find((page) => page.slug === currentPath);
  const sectionRoute = sectionRoutes[currentPath];

  if (servicePage) {
    return <ServiceDetailPage page={servicePage} />;
  }

  if (sectionRoute) {
    return <SectionRoutePage sections={sectionRoute.sections} targetId={sectionRoute.targetId} title={sectionRoute.title} />;
  }

  return <LandingPage />;
}

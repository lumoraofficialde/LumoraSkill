import { defaultLandingSectionOrder, sectionRegistry, type SectionKey } from "../sections";

export type LandingPageProps = {
  sections?: SectionKey[];
};

export function LandingPage({ sections = defaultLandingSectionOrder }: LandingPageProps) {
  return (
    <main className="min-h-screen bg-[#f0f0f0]">
      {sections.map((sectionKey) => {
        const Section = sectionRegistry[sectionKey].Component;
        return <Section key={sectionKey} />;
      })}
    </main>
  );
}

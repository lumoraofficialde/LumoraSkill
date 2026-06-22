import { useEffect } from "react";

import { LandingPage } from "./LandingPage";
import type { SectionKey } from "../sections";

export type SectionRoutePageProps = {
  sections?: SectionKey[];
  targetId?: string;
  title: string;
};

export function SectionRoutePage({ sections, targetId, title }: SectionRoutePageProps) {
  useEffect(() => {
    document.title = title;

    if (!targetId) return undefined;

    const scrollToTarget = () => {
      document.getElementById(targetId)?.scrollIntoView({ block: "start" });
    };

    const frame = window.requestAnimationFrame(scrollToTarget);
    const firstTimer = window.setTimeout(scrollToTarget, 120);
    const secondTimer = window.setTimeout(scrollToTarget, 360);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(firstTimer);
      window.clearTimeout(secondTimer);
    };
  }, [targetId, title]);

  return <LandingPage sections={sections} />;
}

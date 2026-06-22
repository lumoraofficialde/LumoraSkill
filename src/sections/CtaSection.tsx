import { ArrowRight } from "lucide-react";

import { ctaContent } from "../lib/content";
import { siteHref } from "../lib/routing";

export type CtaSectionContent = {
  title: string;
  image: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export type CtaSectionProps = {
  content?: CtaSectionContent;
};

export function CtaSection({ content = ctaContent }: CtaSectionProps) {
  return (
    <section className="flex w-full items-center justify-center bg-[#f0f0f0] py-8 md:py-12">
      <div className="site-shell relative flex min-h-[32rem] items-center overflow-hidden rounded-[1.5rem] md:rounded-[3rem]">
        <img alt="" className="absolute inset-0 h-full w-full object-cover object-[62%_50%]" src={content.image} />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,24,39,0.74),rgba(17,24,39,0.48)_42%,rgba(17,24,39,0.18))]" />
        <div className="relative z-10 max-w-3xl p-8 text-white md:p-16">
          <h2 className="text-4xl font-normal leading-tight tracking-tight md:text-6xl">{content.title}</h2>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a className="inline-flex items-center gap-3 rounded-full bg-[var(--button-orange)] py-2 pl-7 pr-2 text-base font-normal text-white transition-colors hover:bg-[var(--button-orange-hover)]" href={siteHref(content.primaryHref)}>
              {content.primaryLabel}
              <span className="rounded-full bg-white p-2">
                <ArrowRight className="h-5 w-5 text-[var(--button-orange)]" />
              </span>
            </a>
            <a className="inline-flex items-center justify-center rounded-full bg-[var(--button-orange)] px-7 py-3 text-base font-normal text-white transition-colors hover:bg-[var(--button-orange-hover)]" href={siteHref(content.secondaryHref)}>
              {content.secondaryLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

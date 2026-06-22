import { ArrowRight } from "lucide-react";

import { aboutContent } from "../lib/content";
import { siteHref } from "../lib/routing";

export type AboutSectionProps = {
  content?: typeof aboutContent;
};

export function AboutSection({ content = aboutContent }: AboutSectionProps) {
  const [firstImage, secondImage] = content.images;

  return (
    <section className="overflow-hidden rounded-[1.5rem] bg-white pb-12 pt-16 sm:pb-16 sm:pt-20 md:rounded-[3rem] lg:pb-24 lg:pt-32">
      <div className="site-shell">
        <div className="mb-6 flex items-center gap-3 px-5 sm:mb-8 sm:px-8 lg:px-12">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-[11px] font-semibold text-white sm:h-7 sm:w-7 sm:text-[12px]">
            {content.number}
          </div>
          <p className="rounded-full px-3 py-1 text-[12px] font-medium sm:px-4 sm:py-1.5 sm:text-[13px]">
            {content.label}
          </p>
        </div>

        <h2 className="mb-12 px-5 text-[clamp(1.5rem,4vw,3.2rem)] font-medium leading-[1.12] tracking-[-0.02em] text-gray-900 sm:mb-16 sm:px-8 lg:mb-28 lg:px-12">
          {content.titleLineOne}
          <span className="sm:hidden"> </span>
          <br className="hidden sm:block" />
          {content.titleLineTwo}
        </h2>

        <div className="px-5 sm:px-8 lg:hidden">
          <p className="mb-6 text-[15px] font-medium leading-[1.6] text-gray-900 sm:text-[17px]">{content.mobileCopy}</p>

          <div className="mb-8">
            <a
              className="group flex w-fit items-center gap-3 rounded-full bg-[var(--button-orange)] py-2 pl-5 pr-2 text-[13px] font-medium text-white hover:bg-[var(--button-orange-hover)] sm:pl-6 sm:text-[14px]"
              href={siteHref(content.ctaHref)}
            >
              <span className="h-[20px] overflow-hidden">
                <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-1/2">
                  <span className="flex h-[20px] items-center">{content.ctaLabel}</span>
                  <span className="flex h-[20px] items-center">{content.ctaLabel}</span>
                </span>
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white sm:h-8 sm:w-8">
                <ArrowRight className="-rotate-45 text-[var(--button-orange)] transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:rotate-0" size={14} />
              </span>
            </a>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
            <div className="sm:w-[45%]">
              <img alt={firstImage.alt} className="aspect-[4/3] w-full rounded-xl object-cover sm:rounded-2xl" src={firstImage.src} />
            </div>
            <div className="sm:w-[55%]">
              <img alt={secondImage.alt} className="aspect-[4/3] w-full rounded-xl object-cover sm:rounded-2xl" src={secondImage.src} />
            </div>
          </div>
        </div>

        <div className="hidden grid-cols-[26%_1fr_48%] items-end gap-6 px-5 sm:px-8 lg:grid lg:px-12 xl:gap-8">
          <div className="self-end">
            <img alt={firstImage.alt} className="aspect-[4/3] w-full rounded-2xl object-cover" src={firstImage.src} />
          </div>

          <div className="flex flex-col justify-end self-start">
            <p className="mb-6 max-w-[20rem] text-[16px] font-medium leading-[1.65] text-gray-900 xl:text-[18px]">{content.desktopCopy}</p>
            <a
              className="group flex w-fit items-center gap-3 rounded-full bg-[var(--button-orange)] py-2 pl-5 pr-2 text-[13px] font-medium text-white hover:bg-[var(--button-orange-hover)] sm:pl-6 sm:text-[14px]"
              href={siteHref(content.ctaHref)}
            >
              <span className="h-[20px] overflow-hidden">
                <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-1/2">
                  <span className="flex h-[20px] items-center">{content.ctaLabel}</span>
                  <span className="flex h-[20px] items-center">{content.ctaLabel}</span>
                </span>
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white sm:h-8 sm:w-8">
                <ArrowRight className="-rotate-45 text-[var(--button-orange)] transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:rotate-0" size={14} />
              </span>
            </a>
          </div>

          <div className="self-end">
            <img alt={secondImage.alt} className="aspect-[4/3] w-full rounded-2xl object-cover" src={secondImage.src} />
          </div>
        </div>
      </div>
    </section>
  );
}

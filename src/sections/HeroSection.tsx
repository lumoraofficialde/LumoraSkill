import { ArrowUpRight, Camera, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

import { brandContent, heroContent, navigationLinks } from "../lib/content";
import { siteHref } from "../lib/routing";

export type HeroSectionProps = {
  content?: typeof heroContent;
  links?: typeof navigationLinks;
  brand?: typeof brandContent;
};

function Navbar({ brand = brandContent, links = navigationLinks }: Pick<HeroSectionProps, "brand" | "links">) {
  return (
    <nav className="relative z-10 flex w-full items-center justify-between px-6 py-6 md:px-10">
      <a className="hidden flex-1 items-center md:flex" href={siteHref("/")}>
        <img alt={brand.name} className="h-10 w-auto object-contain" src={brand.logo} />
      </a>
      <ul className="hidden items-center gap-8 text-sm font-normal text-[#030303] md:flex">
        {links.map((link) => (
          <li className="group flex items-center gap-1" key={link.label}>
            <a className="flex items-center gap-1 transition-opacity hover:opacity-70" href={siteHref(link.href)}>
              {link.label}
              {link.hasChevron ? (
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              ) : null}
            </a>
          </li>
        ))}
      </ul>
      <a className="md:hidden" href={siteHref("/")}>
        <img alt={brand.name} className="h-9 w-auto object-contain" src={brand.logo} />
      </a>
      <div className="flex flex-1 justify-end">
        <motion.a
          className="group flex items-center gap-2 rounded-full bg-[var(--button-orange)] py-1.5 pl-2 pr-4 text-white transition-colors hover:bg-[var(--button-orange-hover)] md:gap-3 md:py-2 md:pr-6"
          href={siteHref(brand.contactHref)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center justify-center rounded-full bg-white/20 p-1 md:p-1.5">
            <ArrowUpRight className="h-4 w-4 text-white md:h-5 md:w-5" />
          </div>
          <span className="text-xs font-normal md:text-sm">{brand.primaryCta}</span>
        </motion.a>
      </div>
    </nav>
  );
}

function HeroBadge({ label }: { label: string }) {
  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto mb-3 flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/60 px-4 py-2 backdrop-blur-md"
      initial={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <Camera className="h-4 w-4 text-[#030303]" />
      <span className="text-[14px] font-normal text-[#030303]">{label}</span>
    </motion.div>
  );
}

function BottomLeftCard({ content = heroContent }: Pick<HeroSectionProps, "content">) {
  return (
    <motion.div
      animate={{ x: 0, opacity: 1 }}
      className="absolute bottom-28 left-4 right-auto flex w-fit min-w-[140px] flex-col gap-2 rounded-[1.2rem] bg-white/30 p-3 backdrop-blur-xl md:bottom-6 md:left-6 md:right-auto md:min-w-[150px] md:rounded-[1.5rem] md:p-4 lg:bottom-10 lg:left-10 lg:min-w-[180px] lg:gap-3 lg:rounded-[2.2rem] lg:p-5"
      initial={{ x: -20, opacity: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="flex flex-col">
        <span className="text-2xl font-normal tracking-tight text-[#030303] md:text-3xl">{content.statValue}</span>
        <span className="text-[10px] font-normal uppercase tracking-wider text-[#030303] md:text-[12px]">
          {content.statLabel}
        </span>
      </div>
      <motion.a
        className="group flex items-center gap-2 self-start rounded-full bg-[var(--button-orange)] py-1.5 pl-1.5 pr-5 text-white transition-colors hover:bg-[var(--button-orange-hover)]"
        href={siteHref(content.statHref)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex items-center justify-center rounded-full bg-white p-1">
          <ArrowUpRight className="h-4 w-4 text-[var(--button-orange)]" />
        </div>
        <span className="text-[14px] font-normal text-white">{content.statCta}</span>
      </motion.a>
    </motion.div>
  );
}

function BottomRightCorner({ content = heroContent }: Pick<HeroSectionProps, "content">) {
  return (
    <motion.div
      animate={{ y: 0, opacity: 1 }}
      className="absolute bottom-0 right-0 flex items-center gap-3 rounded-tl-[1.5rem] bg-[#f0f0f0] p-3 pb-3 pl-8 pt-5 sm:gap-4 sm:rounded-tl-[2rem] sm:p-4 sm:pl-10 sm:pt-6 md:gap-6 md:rounded-tl-[3.5rem] md:p-6 md:pl-14 md:pt-8"
      initial={{ y: 20, opacity: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
    >
      <div className="pointer-events-none absolute -top-[1.5rem] right-0 h-[1.5rem] w-[1.5rem] sm:-top-[2rem] sm:h-[2rem] sm:w-[2rem] md:-top-[3.5rem] md:h-[3.5rem] md:w-[3.5rem]">
        <svg fill="none" height="100%" viewBox="0 0 56 56" width="100%" xmlns="http://www.w3.org/2000/svg">
          <path d="M56 56V0C56 30.9279 30.9279 56 0 56H56Z" fill="#f0f0f0" />
        </svg>
      </div>
      <div className="pointer-events-none absolute bottom-0 -left-[1.5rem] h-[1.5rem] w-[1.5rem] sm:-left-[2rem] sm:h-[2rem] sm:w-[2rem] md:-left-[3.5rem] md:h-[3.5rem] md:w-[3.5rem]">
        <svg fill="none" height="100%" viewBox="0 0 56 56" width="100%" xmlns="http://www.w3.org/2000/svg">
          <path d="M56 56H0C30.9279 56 56 30.9279 56 0V56Z" fill="#f0f0f0" />
        </svg>
      </div>
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--button-orange)] bg-[var(--button-orange)] md:h-14 md:w-14">
        <ArrowUpRight className="h-5 w-5 text-white md:h-6 md:w-6" />
      </div>
      <div>
        <p className="text-[16px] font-normal text-[#030303] md:text-[20px]">{content.cornerTitle}</p>
        <a className="flex items-center gap-1 text-[#030303] transition-opacity hover:opacity-70" href={siteHref(content.cornerHref)}>
          <span className="text-[12px] font-normal md:text-[15px]">{content.cornerLabel}</span>
          <ChevronRight className="h-4 w-4" />
        </a>
      </div>
    </motion.div>
  );
}

export function HeroSection({ content = heroContent, links = navigationLinks, brand = brandContent }: HeroSectionProps) {
  return (
    <div className="flex min-h-[100dvh] w-full items-center justify-center bg-[#f0f0f0] py-3 md:py-5" id={content.id}>
      <section className="site-shell hero-shell group relative flex flex-col items-center overflow-hidden rounded-[1.5rem] md:rounded-[3rem]">
        <img alt="" className="absolute inset-0 z-0 h-full w-full object-cover object-[55%_50%] lg:object-center" src={content.image} />
        <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_52%_8%,rgba(255,255,255,0.9),rgba(255,255,255,0.34)_42%,rgba(240,240,240,0.08)_100%)]" />
        <div className="relative z-10 flex min-h-[inherit] w-full flex-col items-center">
          <Navbar brand={brand} links={links} />
          <div className="flex w-full max-w-4xl flex-col items-center px-6 pt-8 text-center">
            <HeroBadge label={content.badge} />
            <motion.h1
              animate={{ opacity: 1, scale: 1 }}
              className="mb-2 text-4xl font-normal leading-[1.05] tracking-tight text-[#030303] sm:text-5xl md:text-6xl lg:text-[80px]"
              initial={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {content.title}
            </motion.h1>
            <motion.p
              animate={{ opacity: 1 }}
              className="max-w-xl text-sm font-normal leading-relaxed text-[#030303] opacity-80 sm:text-base md:text-lg"
              initial={{ opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {content.copy}
            </motion.p>
          </div>
          <BottomLeftCard content={content} />
          <BottomRightCorner content={content} />
        </div>
      </section>
    </div>
  );
}

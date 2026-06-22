import { useState } from "react";
import { CalendarDays, ChevronDown, Edit3, Menu, Star, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { woodNestHeroContent } from "../lib/content";
import { siteHref } from "../lib/routing";

export type WoodNestHeroSectionProps = {
  content?: typeof woodNestHeroContent;
};

const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

function fadeUp(delay: number, reduceMotion = false) {
  if (reduceMotion) {
    return {
      animate: { opacity: 1, y: 0 },
      initial: false,
      transition: { duration: 0 }
    };
  }

  return {
    animate: { opacity: 1, y: 0 },
    initial: { opacity: 0, y: 28 },
    transition: { delay, duration: 0.7, ease: easeOutExpo }
  };
}

function fadeDown(delay: number, reduceMotion = false) {
  if (reduceMotion) {
    return {
      animate: { opacity: 1, y: 0 },
      initial: false,
      transition: { duration: 0 }
    };
  }

  return {
    animate: { opacity: 1, y: 0 },
    initial: { opacity: 0, y: -20 },
    transition: { delay, duration: 0.6, ease: easeOutExpo }
  };
}

function fadeRight(delay: number, reduceMotion = false) {
  if (reduceMotion) {
    return {
      animate: { opacity: 1, x: 0 },
      initial: false,
      transition: { duration: 0 }
    };
  }

  return {
    animate: { opacity: 1, x: 0 },
    initial: { opacity: 0, x: 40 },
    transition: { delay, duration: 0.8, ease: easeOutExpo }
  };
}

function FotoeckeMark() {
  return (
    <a aria-label="Zur Startseite" className="flex h-[50px] w-[142px] items-center gap-3 text-white" href={siteHref("/")}>
      <span className="flex flex-col gap-1">
        <span className="block h-[4px] w-9 rounded-full bg-[#ffb33f]" />
        <span className="block h-[4px] w-9 rounded-full bg-white/70" />
        <span className="block h-[4px] w-9 rounded-full bg-[#e02b10]" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[22px] font-semibold tracking-tight">Fotoecke</span>
        <span className="mt-1 text-[11px] font-normal tracking-[0.12em] text-white/65">RHEINE</span>
      </span>
    </a>
  );
}

function CalendarDropdown({ selected }: { selected: number }) {
  const blanks = Array.from({ length: 6 }, (_, index) => index);
  const days = Array.from({ length: 30 }, (_, index) => index + 1);
  const weekdays = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl bg-[rgba(30,38,60,0.97)] p-4 shadow-xl backdrop-blur-[16px]"
      exit={{ opacity: 0, y: -8 }}
      initial={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <p className="mb-3 text-center text-[13px] leading-5 tracking-wide text-white/60">Juni 2026</p>
      <div className="grid grid-cols-7 gap-y-1">
        {weekdays.map((day) => (
          <span className="text-center text-[11px] leading-5 text-white/30" key={day}>
            {day}
          </span>
        ))}
        {blanks.map((blank) => (
          <span aria-hidden="true" key={`blank-${blank}`} />
        ))}
        {days.map((day) => (
          <button
            className={`h-7 rounded-lg text-[13px] leading-5 transition-colors ${
              day === selected ? "bg-white font-semibold text-[#34405c]" : "text-white/75 hover:bg-white/10"
            }`}
            key={day}
            type="button"
          >
            {day}
          </button>
        ))}
      </div>
    </motion.div>
  );
}

function DatePill({ label, onClick, open, selectedDay }: { label: string; onClick: () => void; open: boolean; selectedDay: number }) {
  return (
    <div className="relative w-full">
      <motion.button
        className={`flex w-full items-center gap-1.5 rounded-[10px] bg-black/35 p-3 text-left text-base leading-6 text-white transition-colors hover:bg-black/50 sm:p-4 ${
          open ? "ring-1 ring-white/20" : ""
        }`}
        onClick={onClick}
        transition={{ duration: 0.18, ease: "easeOut" }}
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        <CalendarDays className="h-5 w-5 shrink-0 text-[#515c62]" strokeWidth={1.8} />
        <span className="flex-1">{label}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="h-4 w-4 text-[#515c62]" strokeWidth={2} />
        </motion.span>
      </motion.button>
      <AnimatePresence>{open ? <CalendarDropdown selected={selectedDay} /> : null}</AnimatePresence>
    </div>
  );
}

function ReserveCard({ content = woodNestHeroContent }: WoodNestHeroSectionProps) {
  const [openCalendar, setOpenCalendar] = useState<"start" | "end" | null>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <motion.aside className="flex lg:flex-col lg:justify-end lg:pl-10 xl:pl-16" {...fadeRight(0.4, shouldReduceMotion)}>
      <div className="relative flex w-full max-w-[410px] flex-col gap-5 overflow-visible rounded-[26px] p-5 sm:gap-[30px] sm:rounded-[35px] sm:p-[30px]">
        <div className="pointer-events-none absolute inset-0 rounded-[26px] backdrop-blur-[12.5px] sm:rounded-[35px]" />
        <div className="pointer-events-none absolute inset-0 rounded-[26px] bg-black/25 mix-blend-soft-light sm:rounded-[35px]" />
        <div className="relative flex items-start justify-between gap-4">
          <h2 className="w-[240px] text-[26px] font-normal leading-8 text-white sm:w-[280px] sm:text-[32px] sm:leading-9">
            {content.card.title[0]}
            <br />
            {content.card.title[1]}
          </h2>
          <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/35" type="button">
            <Edit3 className="h-5 w-5 text-[#bdc6c7]/40" strokeWidth={1.7} />
          </button>
        </div>

        <div className="relative flex gap-2.5">
          <DatePill
            label={content.card.dates[0]}
            onClick={() => setOpenCalendar(openCalendar === "start" ? null : "start")}
            open={openCalendar === "start"}
            selectedDay={22}
          />
          <DatePill
            label={content.card.dates[1]}
            onClick={() => setOpenCalendar(openCalendar === "end" ? null : "end")}
            open={openCalendar === "end"}
            selectedDay={23}
          />
        </div>

        <div className="relative h-16 overflow-hidden rounded-[10px] bg-black/35 sm:h-[73px]">
          <div className="absolute left-4 top-3 sm:top-4">
            <p className="text-sm leading-4 text-[#bdc6c7]/40">Besuch</p>
            <p className="mt-0.5 text-base leading-6 text-white">{content.card.checkIn}</p>
          </div>
          <div className="absolute right-4 top-3 text-right sm:top-4">
            <p className="text-sm leading-4 text-[#bdc6c7]/40">Öffnung</p>
            <p className="mt-0.5 text-base leading-6 text-white">{content.card.checkOut}</p>
          </div>
          <div className="absolute left-1/2 top-1/2 h-11 w-px -translate-x-1/2 -translate-y-1/2 bg-[#515c62]/40" />
        </div>

        <div className="relative flex flex-col gap-6">
          <div className="flex items-end justify-between gap-5">
            <p className="whitespace-nowrap text-[28px] leading-7 text-white sm:text-[32px]">
              {content.card.price}
              <span className="text-lg text-[#515c62] sm:text-xl">{content.card.priceNote}</span>
            </p>
            <p className="whitespace-nowrap text-sm leading-4 text-white">{content.card.guests}</p>
          </div>
          <motion.a
            className="flex h-11 w-full items-center justify-center rounded-[10px] bg-white text-base font-semibold leading-6 text-black transition-colors hover:bg-[#f0f0f0] sm:h-12"
            href={siteHref(content.card.href)}
            transition={{ duration: 0.18, ease: "easeOut" }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {content.card.cta}
          </motion.a>
        </div>
      </div>
    </motion.aside>
  );
}

export function WoodNestHeroSection({ content = woodNestHeroContent }: WoodNestHeroSectionProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-[#e02b10]" id={content.id}>
      <img alt="" className="absolute inset-0 h-full w-full object-cover" src={content.poster} />

      <motion.header
        className="relative z-20 flex items-center justify-between px-4 pt-[30px] sm:px-8 sm:pt-[45px] md:px-[65px] md:pt-[60px]"
        {...fadeDown(0.05, shouldReduceMotion)}
      >
        <FotoeckeMark />
        <nav className="hidden items-center gap-11 md:flex">
          {content.nav.map((item) => (
            <motion.a
              className="text-base font-normal leading-6 text-white"
              href={siteHref(item.href)}
              key={item.label}
              transition={{ duration: 0.15 }}
              whileHover={{ opacity: 0.6 }}
              whileTap={{ scale: 0.96 }}
            >
              {item.label}
            </motion.a>
          ))}
        </nav>
        <motion.a
          className="hidden rounded-[10px] bg-white px-8 py-3 text-base font-semibold leading-6 text-black transition-colors hover:bg-[#f0f0f0] md:inline-flex"
          href={siteHref(content.primaryCta.href)}
          transition={{ duration: 0.18, ease: "easeOut" }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          {content.primaryCta.label}
        </motion.a>
        <button
          aria-expanded={menuOpen}
          aria-label="Menü öffnen"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-md md:hidden"
          onClick={() => setMenuOpen((value) => !value)}
          type="button"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="absolute left-4 right-4 top-full z-50 mt-2 flex flex-col gap-4 rounded-2xl bg-[#2a3349] p-6 text-white shadow-xl md:hidden"
              exit={{ opacity: 0, y: -8 }}
              initial={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {content.nav.map((item) => (
                <a className="text-base leading-6" href={siteHref(item.href)} key={item.label}>
                  {item.label}
                </a>
              ))}
              <a className="mt-1 rounded-[10px] bg-white px-5 py-3 text-center text-base font-semibold text-black" href={siteHref(content.primaryCta.href)}>
                {content.primaryCta.label}
              </a>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.header>

      <main className="relative z-10 flex min-h-[calc(100dvh-110px)] flex-col px-4 pb-5 pt-4 sm:px-8 sm:pb-14 sm:pt-10 md:px-[65px] md:pb-[60px] md:pt-16">
        <div className="flex flex-1 flex-col gap-6 sm:gap-10 lg:flex-row lg:items-stretch lg:gap-0">
          <div className="flex flex-1 flex-col justify-between">
            <h1 aria-label={content.headline.join(" ")} className="text-[clamp(52px,9vw,128px)] font-normal leading-[0.82] tracking-tight text-white">
              {content.headline.map((line, index) => (
                <motion.span
                  aria-hidden="true"
                  className={`block ${index === 1 ? "text-white/50" : ""}`}
                  key={line}
                  {...fadeUp(0.2 + index * 0.15, shouldReduceMotion)}
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            <div className="mt-6 flex flex-col items-start gap-4 sm:mt-10 sm:flex-row sm:gap-8 lg:mt-0 lg:gap-0">
              <motion.p className="w-full text-[clamp(15px,1.3vw,18px)] font-normal leading-6 text-white/80 sm:w-[300px]" {...fadeUp(0.65, shouldReduceMotion)}>
                {content.subline}
              </motion.p>
              <motion.div className="flex flex-col gap-2 sm:ml-8 lg:ml-[140px]" {...fadeUp(0.75, shouldReduceMotion)}>
                <div className="flex items-center gap-1">
                  <Star className="h-7 w-7 fill-[#ffb33f] text-[#ffb33f]" strokeWidth={1.5} />
                  <span className="text-4xl font-normal leading-[34px] text-white">{content.rating.value}</span>
                </div>
                <p className="text-base font-normal leading-5 text-white sm:text-xl sm:leading-6">{content.rating.caption}</p>
              </motion.div>
            </div>
          </div>

          <ReserveCard content={content} />
        </div>
      </main>
    </section>
  );
}

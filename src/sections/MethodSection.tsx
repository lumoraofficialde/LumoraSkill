import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, BadgeCheck, Camera, CheckCircle, ClipboardCheck, MessagesSquare, Minus, Plus } from "lucide-react";

import { methodContent, type MethodTab } from "../lib/content";
import { siteHref } from "../lib/routing";

export type MethodSectionContent = {
  id: string;
  eyebrow: string;
  headlineStart: string;
  headlineEnd: string;
  pills: readonly [string, string];
  tabs: ReadonlyArray<MethodTab>;
  cardTitle: string;
  cardCopy: string;
  cardLongCopy: string;
  cardHeadline: string;
  cardCta: string;
  cardHref: string;
  badgeLabel: string;
  countTarget: number;
  countLabel: string;
  image: string;
  imageAlt: string;
};

export type MethodSectionProps = {
  content?: MethodSectionContent;
};

export function MethodSection({ content = methodContent }: MethodSectionProps) {
  const [activeTab, setActiveTab] = useState(() => content.tabs[0]?.id ?? "");
  const [countValue, setCountValue] = useState(0);
  const countStartedRef = useRef(false);
  const countFrameRef = useRef<number | null>(null);

  const handleStartCount = () => {
    if (countStartedRef.current) return;
    countStartedRef.current = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCountValue(content.countTarget);
      return;
    }

    const duration = 2000;
    const start = performance.now();
    const animateCount = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCountValue(Math.round(eased * content.countTarget));

      if (progress < 1) {
        countFrameRef.current = requestAnimationFrame(animateCount);
      }
    };

    countFrameRef.current = requestAnimationFrame(animateCount);
  };

  useEffect(() => {
    return () => {
      if (countFrameRef.current) {
        cancelAnimationFrame(countFrameRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!content.tabs.some((tab) => tab.id === activeTab)) {
      setActiveTab(content.tabs[0]?.id ?? "");
    }
  }, [activeTab, content.tabs]);

  return (
    <section className="overflow-hidden bg-[#F4F6FA] py-20 text-[#111] lg:py-32" id={content.id}>
      <div className="site-shell grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <motion.div
            className="mb-6 flex items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <span className="h-2 w-2 rounded-full bg-[var(--button-orange)]" />
            <span className="text-[15px] font-medium tracking-wide">{content.eyebrow}</span>
          </motion.div>

          <motion.h2
            className="mb-8 text-[clamp(1.7rem,5.5vw,4.5rem)] font-medium leading-[1.05] tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            viewport={{ once: true, amount: 0.3 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            {content.headlineStart}{" "}
            <span className="mx-[-0.02em] inline-flex h-[0.82em] w-[1.12em] translate-y-[-0.08em] scale-[1.08] items-center justify-center rounded-full bg-white align-middle shadow-[0_5px_18px_rgba(17,17,17,0.06)]">
              <Camera className="h-[0.46em] w-[0.46em] text-[var(--button-orange)]" strokeWidth={2.2} />
            </span>{" "}
            {content.headlineEnd}
          </motion.h2>

          <motion.div
            className="mb-12 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            viewport={{ once: true, amount: 0.3 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
              <ClipboardCheck className="h-[18px] w-[18px] text-gray-700" />
              <span className="text-[15px] font-medium">{content.pills[0]}</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
              <MessagesSquare className="h-[18px] w-[18px] text-gray-700" />
              <span className="text-[15px] font-medium">{content.pills[1]}</span>
            </div>
          </motion.div>

          <motion.div
            className="space-y-3"
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            viewport={{ once: true, amount: 0.3 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            {content.tabs.map((tab) => {
              const isActive = activeTab === tab.id;

              return (
                <div
                  className={`overflow-hidden rounded-[24px] transition-all duration-300 ${
                    isActive ? "bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)]" : "cursor-pointer hover:bg-black/5"
                  }`}
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <button aria-expanded={isActive} className="flex w-full items-center justify-between gap-6 p-7 text-left md:p-8" type="button">
                    <span className="text-[22px] font-medium tracking-tight">{tab.title}</span>
                    <span className="relative grid h-9 w-9 flex-none place-items-center rounded-full bg-[#F4F6FA] text-[#111]">
                      <AnimatePresence initial={false} mode="wait">
                        {isActive ? (
                          <motion.span animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -90 }} initial={{ opacity: 0, rotate: 90 }} key="minus" transition={{ duration: 0.18 }}>
                            <Minus className="h-5 w-5" />
                          </motion.span>
                        ) : (
                          <motion.span animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }} initial={{ opacity: 0, rotate: -90 }} key="plus" transition={{ duration: 0.18 }}>
                            <Plus className="h-5 w-5" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive ? (
                      <motion.div animate={{ height: "auto", opacity: 1 }} className="overflow-hidden" exit={{ height: 0, opacity: 0 }} initial={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }}>
                        <p className="px-7 pb-7 text-[16px] leading-[1.65] text-gray-500 md:px-8 md:pb-8 md:text-[17px]">{tab.text}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          className="h-full lg:col-span-7"
          initial={{ opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          viewport={{ once: true, amount: 0.25 }}
          whileInView={{ opacity: 1 }}
        >
          <div className="flex h-full min-h-[560px] flex-col gap-8 rounded-[2.5rem] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] md:p-8 xl:flex-row xl:p-12">
            <div className="flex flex-1 flex-col justify-between gap-12">
              <div>
                <div className="mb-5 flex items-center gap-2.5">
                  <CheckCircle className="h-5 w-5 text-[var(--button-orange)]" />
                  <span className="text-[15px] font-bold tracking-wide">{content.cardTitle}</span>
                </div>
                <p className="max-w-[300px] text-[18px] leading-[1.6] text-gray-500">{content.cardCopy}</p>
                <p className="mt-6 max-w-[390px] text-[16px] leading-[1.65] text-gray-500 md:text-[15px] md:leading-[1.55]">
                  {content.cardLongCopy}
                </p>
              </div>

              <div className="pb-0.5">
                <h3 className="mb-8 text-[clamp(1.7rem,5vw,46px)] font-medium leading-[1.1] tracking-tight">
                  {content.cardHeadline.split("\n").map((line) => (
                    <span key={line}>
                      {line}
                      <br />
                    </span>
                  ))}
                </h3>
                <a className="flex w-full items-center justify-between rounded-full bg-[var(--button-orange)] px-7 py-4 text-[15px] font-medium text-white transition-colors hover:bg-[var(--button-orange-hover)]" href={siteHref(content.cardHref)}>
                  {content.cardCta}
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div className="relative h-[360px] w-full flex-shrink-0 overflow-hidden rounded-[2.5rem] md:h-[450px] xl:h-auto xl:w-[320px] 2xl:w-[410px]">
              <img alt={content.imageAlt} className="absolute inset-0 z-0 h-full w-full object-cover object-[50%_34%]" src={content.image} />
              <div className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(17,17,17,0.02),rgba(17,17,17,0.28))]" />

              <motion.div
                className="absolute right-6 top-6 z-10 flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-[15px] font-medium text-[#111] shadow-md lg:right-8 lg:top-8"
                initial={{ opacity: 0, scale: 0.86 }}
                transition={{ duration: 0.45, delay: 0.35 }}
                viewport={{ once: true, amount: 0.3 }}
                whileInView={{ opacity: 1, scale: 1 }}
              >
                <BadgeCheck className="h-5 w-5 text-[var(--button-orange)]" />
                {content.badgeLabel}
              </motion.div>

              <motion.div
                className="absolute bottom-6 left-6 z-10 w-[208px] overflow-hidden rounded-[28px] bg-white text-[#111] shadow-lg lg:bottom-8 lg:left-8"
                initial={{ opacity: 0, x: -20 }}
                onViewportEnter={handleStartCount}
                transition={{ duration: 0.45, delay: 0.45 }}
                viewport={{ once: true, amount: 0.3 }}
                whileInView={{ opacity: 1, x: 0 }}
              >
                <div className="px-5 pb-4 pt-5">
                  <p className="mb-1.5 text-[15px] font-medium text-gray-600">{content.countLabel}</p>
                  <p className="text-[42px] font-medium leading-none tracking-tight">{countValue}</p>
                </div>
                <div className="flex items-center justify-center bg-[var(--button-orange)] px-4 py-3 text-white">
                  <span className="whitespace-nowrap text-[13px] font-medium tracking-tight">Passfoto, Portrait, Rahmen</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

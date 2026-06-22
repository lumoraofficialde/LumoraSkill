import type { ReactNode } from "react";
import { Camera, MapPinned, Rocket } from "lucide-react";
import { motion } from "motion/react";

import { studioFooterContent } from "../lib/content";
import { siteHref } from "../lib/routing";

type FitnessButtonProps = {
  children: ReactNode;
  icon?: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
};

export type StudioFooterSectionProps = {
  content?: typeof studioFooterContent;
};

function classNames(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function FitnessButton({ children, icon, variant = "secondary", className, onClick }: FitnessButtonProps) {
  const baseClasses =
    "px-[18px] py-[12px] rounded-lg flex items-center justify-center gap-[10px] text-base font-normal cursor-pointer transition-all duration-200";
  const variantClasses =
    variant === "primary"
      ? "bg-[#060606] text-white shadow-[inset_0px_4px_8px_rgba(255,255,255,0.25),0px_4px_12px_rgba(3,3,3,0.18)] hover:shadow-[inset_0px_4px_8px_rgba(255,255,255,0.35),0px_8px_24px_rgba(3,3,3,0.22)]"
      : "bg-[#F5F5F5] text-[#060606] border border-transparent hover:bg-white hover:border-black/10 shadow-sm";

  return (
    <motion.button
      className={classNames(baseClasses, variantClasses, className)}
      onClick={onClick}
      type="button"
      whileHover={{ scale: 1.02, translateY: -1 }}
      whileTap={{ scale: 0.98 }}
    >
      {variant === "primary" ? <Rocket className="h-5 w-5 text-white" /> : icon}
      <span>{children}</span>
    </motion.button>
  );
}

export function StudioFooterSection({ content = studioFooterContent }: StudioFooterSectionProps) {
  const goTo = (href: string) => {
    window.location.href = siteHref(href);
  };

  return (
    <section className="bg-[#f0f0f0] px-4 py-8 sm:px-6 sm:py-10" id={content.id}>
      <motion.footer
        className="site-shell flex flex-col rounded-[32px] border border-white/20 bg-[#FFFFF0]/95 p-6 shadow-xl backdrop-blur-md sm:py-8 md:px-12 md:py-8"
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.25 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <div className="grid grid-cols-2 gap-x-8 gap-y-6 sm:gap-y-6 lg:grid-cols-[auto_1fr_auto_auto] lg:gap-x-16">
          <div>
            <Camera className="h-8 w-8 text-black" strokeWidth={2.5} />
          </div>

          <h2 className="text-2xl font-medium tracking-tight text-black md:text-3xl">{content.heading}</h2>

          <div className="col-span-2 flex flex-wrap gap-3 lg:col-span-1 lg:self-end">
            <FitnessButton className="!gap-2 !px-5 !py-2 !text-xs" onClick={() => goTo(content.primaryAction.href)} variant="primary">
              {content.primaryAction.label}
            </FitnessButton>
            <FitnessButton
              className="!gap-2 !px-5 !py-2 !text-xs"
              icon={<MapPinned className="h-4 w-4 text-[#060606]" />}
              onClick={() => goTo(content.secondaryAction.href)}
              variant="secondary"
            >
              {content.secondaryAction.label}
            </FitnessButton>
          </div>

          {content.menus.map((menu) => (
            <nav className="flex flex-col gap-3 sm:self-end" key={menu.title}>
              <p className="text-[11px] font-medium uppercase tracking-[0.05em] text-black">{menu.title}</p>
              {menu.links.map((link) => (
                <a className="whitespace-nowrap text-sm font-medium text-black/70 transition-colors hover:text-black" href={siteHref(link.href)} key={link.label}>
                  {link.label}
                </a>
              ))}
            </nav>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-[10px] font-medium uppercase tracking-tight text-[#060606]/40 sm:mt-8">
          <span>{content.copyright}</span>
          <span>{content.copyright}</span>
        </div>
      </motion.footer>
    </section>
  );
}

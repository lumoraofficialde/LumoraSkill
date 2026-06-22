import { type ComponentType, type ReactNode } from "react";
import { MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";

import { haulFooterContent } from "../lib/content";
import { siteHref } from "../lib/routing";

type FooterButtonProps = {
  children: ReactNode;
  icon?: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  href: string;
};

type FooterActionIcon = "phone" | "mapPin";

function classNames(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const actionIcons: Record<FooterActionIcon, ComponentType<{ className?: string }>> = {
  phone: Phone,
  mapPin: MapPin
};

function FooterButton({ children, icon, variant = "secondary", className, href }: FooterButtonProps) {
  const baseClasses =
    "px-[18px] py-[12px] rounded-lg flex items-center justify-center gap-[10px] text-base font-normal cursor-pointer transition-all duration-200";
  const variantClasses =
    variant === "primary"
      ? "bg-[#060606] text-white shadow-[inset_0px_4px_8px_rgba(255,255,255,0.25),0px_4px_12px_rgba(255,255,255,0.25)] hover:shadow-[inset_0px_4px_8px_rgba(255,255,255,0.35),0px_8px_24px_rgba(255,255,255,0.35)]"
      : "bg-[#F5F5F5] text-[#060606] border border-transparent hover:bg-white hover:border-black/10 shadow-sm";

  return (
    <motion.a
      className={classNames(baseClasses, variantClasses, className)}
      href={siteHref(href)}
      whileHover={{ scale: 1.02, translateY: -1 }}
      whileTap={{ scale: 0.98 }}
    >
      {icon}
      {children}
    </motion.a>
  );
}

function BrandLogo({ brand, logo }: Pick<typeof haulFooterContent, "brand" | "logo">) {
  return (
    <div className="flex items-center gap-3">
      <img alt={brand} className="h-12 w-auto object-contain" src={logo} />
      <span className="text-2xl font-bold text-gray-900 md:text-3xl">{brand}</span>
    </div>
  );
}

export type HaulFooterSectionProps = {
  content?: typeof haulFooterContent;
};

export function HaulFooterSection({ content = haulFooterContent }: HaulFooterSectionProps) {
  return (
    <section
      className="relative h-screen overflow-hidden bg-cover bg-center"
      id="haul-footer"
      style={{ backgroundImage: `url("${content.backgroundImage}")` }}
    >
      {/* Rule: use the page brand, real site links, contextual actions, one static background image, and no intro spacer. */}
      <div className="absolute top-0 z-30 w-full px-4 pt-12 md:pt-24 lg:pt-12">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-white/95 shadow-xl backdrop-blur-sm md:rounded-3xl"
          initial={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex flex-col justify-between gap-10 p-6 md:flex-row md:p-10">
            <BrandLogo brand={content.brand} logo={content.logo} />

            <div className="flex flex-col gap-8 sm:flex-row md:gap-14 lg:gap-20">
              {content.columns.map((column) => (
                <div className="flex flex-col gap-3" key={column.title}>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900">{column.title}</h3>
                  {column.links.map((link) => (
                    <a className="font-medium text-gray-500 transition-colors hover:text-orange-600" href={siteHref(link.href)} key={link.label}>
                      {link.label}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5 border-t border-gray-100 bg-white p-6 sm:flex-row sm:items-center sm:justify-between md:px-10">
            <div className="flex flex-wrap gap-3">
              {content.actions.map((action) => {
                const Icon = actionIcons[action.icon];

                return (
                  <FooterButton className="!gap-2 !px-5 !py-2 !text-xs" href={action.href} icon={<Icon className="h-4 w-4" />} key={action.label} variant={action.variant}>
                    {action.label}
                  </FooterButton>
                );
              })}
            </div>

            <p className="text-sm font-medium text-gray-500">{content.copyright}</p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {content.bottomLinks.map((link) => (
                <a
                  className="text-xs font-medium uppercase tracking-widest text-gray-500 transition-colors hover:text-orange-600"
                  href={siteHref(link.href)}
                  key={link.label}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

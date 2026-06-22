import { footerContent } from "../lib/content";
import { siteHref } from "../lib/routing";

export type FooterSectionProps = {
  content?: typeof footerContent;
};

export function FooterSection({ content = footerContent }: FooterSectionProps) {
  return (
    <footer className="site-shell border-t border-[rgba(30,50,90,0.12)] px-6 py-12" id="kontakt">
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <img alt={content.brand} className="h-12 w-auto object-contain" src={content.logo} />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#030303]">{content.copy}</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {content.columns.map((column) => (
            <div key={column.title}>
              <a className="mb-4 block text-sm text-[#030303] transition-opacity hover:opacity-70" href={siteHref(column.href)}>
                {column.title}
              </a>
              <div className="grid gap-3">
                {column.links.map((link) => (
                  <a className="text-sm text-[#030303] transition-opacity hover:opacity-70" href={siteHref(link.href)} key={link.label}>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

import { featuresContent } from "../lib/content";
import { isVideoMedia } from "../lib/media";
import { siteHref } from "../lib/routing";

export type FeaturesSectionProps = {
  content?: typeof featuresContent;
};

function LiquidButton({ children, href, tone = "dark" }: { children: string; href: string; tone?: "dark" | "light" }) {
  const toneClass = tone === "light" ? "liquid-glass-light text-[#030303]" : "text-white/90";

  return (
    <a className={`liquid-glass rounded-xl px-5 py-2.5 text-sm transition-transform hover:scale-[1.02] ${toneClass}`} href={siteHref(href)}>
      {children}
    </a>
  );
}

function CardMedia({ label, src }: { label: string; src: string }) {
  if (isVideoMedia(src)) {
    return <video aria-label={label} autoPlay className="absolute inset-0 h-full w-full object-cover" loop muted playsInline src={src} />;
  }

  return <img alt={label} className="absolute inset-0 h-full w-full object-cover" loading="lazy" src={src} />;
}

function MultilineText({ className, text }: { className: string; text: string }) {
  const lines = text.split("\n");

  return (
    <>
      {lines.map((line, index) => (
        <span className={className} key={`${line}-${index}`}>
          {line}
          {index < lines.length - 1 ? <br /> : null}
        </span>
      ))}
    </>
  );
}

export function FeaturesSection({ content = featuresContent }: FeaturesSectionProps) {
  const [firstCard, secondCard, thirdCard, fourthCard] = content.cards;

  return (
    <section className="w-full bg-[#f0f0f0] px-6 py-16 text-[#030303] md:px-12 lg:px-20" id={content.id}>
      <div className="mx-auto max-w-[1500px]">
        <header className="mb-10 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <h2 className="text-2xl font-normal tracking-tight md:text-4xl lg:text-[2.75rem]">
            <span>{content.headlinePrimary}</span>
            <span className="mt-2 block text-black/45">{content.headlineSecondary}</span>
          </h2>
          <div className="shrink-0 md:pt-3">
            <LiquidButton href={content.ctaHref} tone="light">
              {content.ctaLabel}
            </LiquidButton>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:grid-rows-2">
          <article className="feature-card flex min-h-[28rem] flex-col p-7 md:row-span-2">
            <CardMedia label={firstCard.videoLabel} src={firstCard.video} />
            <div className="relative flex justify-between text-sm text-white/60">
              <span>{firstCard.eyebrowLeft}</span>
              <span>{firstCard.eyebrowRight}</span>
            </div>
            <div className="flex-1" />
            <div className="relative">
              <h3 className="text-xl font-medium text-white md:text-2xl">
                <MultilineText className="" text={firstCard.title} />
              </h3>
              <div className="mt-4 h-px w-full bg-white/20" />
              <p className="mt-4 text-xs text-white/70">{firstCard.copy}</p>
            </div>
          </article>

          <article className="feature-card-dark flex min-h-[19rem] flex-col p-7 md:col-span-2">
            <CardMedia label={secondCard.videoLabel} src={secondCard.video} />
            <div className="relative flex justify-between">
              <h3 className="text-xl font-medium text-white md:text-2xl">{secondCard.title}</h3>
              <span className="text-sm text-white/60">{secondCard.eyebrowRight}</span>
            </div>
            <div className="relative flex-1 min-h-48" />
          </article>

          <article className="feature-card flex min-h-[19rem] flex-col p-7">
            <CardMedia label={thirdCard.videoLabel} src={thirdCard.video} />
            <div className="relative flex justify-between text-sm text-white/60">
              <span>{thirdCard.eyebrowLeft}</span>
              <span>{thirdCard.eyebrowRight}</span>
            </div>
            <p className="relative mt-10 text-xs text-white/80">{thirdCard.copy}</p>
            <div className="flex-1" />
            {thirdCard.buttonLabel && thirdCard.buttonHref ? (
              <div className="relative mt-6">
                <LiquidButton href={thirdCard.buttonHref}>{thirdCard.buttonLabel}</LiquidButton>
              </div>
            ) : null}
          </article>

          <article className="feature-card flex min-h-[19rem] flex-col p-7">
            <CardMedia label={fourthCard.videoLabel} src={fourthCard.video} />
            <div className="relative flex justify-between text-sm text-white/60">
              <span>{fourthCard.eyebrowLeft}</span>
              <span>{fourthCard.eyebrowRight}</span>
            </div>
            <div className="flex-1" />
            <p className="relative text-center text-xs text-white/80">{fourthCard.copy}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

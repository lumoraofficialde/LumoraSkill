import { pricingContent } from "../lib/content";
import { siteHref } from "../lib/routing";

export type PricingSectionContent = {
  id: string;
  eyebrow: string;
  title: string;
  emphasis: string;
  products: ReadonlyArray<{
    title: string;
    price: string;
    priceNote: string;
    list: ReadonlyArray<string>;
    description: string;
    href: string;
    image: string;
  }>;
  bottomProduct: {
    title: string;
    price: string;
    description: string;
    href: string;
    image: string;
  };
};

export type PricingSectionProps = {
  content?: PricingSectionContent;
};

export function PricingSection({ content = pricingContent }: PricingSectionProps) {
  return (
    <section className="c2-section" id={content.id}>
      <div className="c2-container">
        <p className="c2-eyebrow">{content.eyebrow}</p>
        <h2 className="c2-title">
          {content.title} <em>{content.emphasis}</em>
        </h2>

        <div className="c2-grid-wrapper">
          <div className="c2-grid">
            {content.products.map((product) => (
              <article className="c2-card" key={product.title}>
                <div className="c2-dot-bl" />
                <div className="c2-dot-br" />
                <h3 className="c2-card-title">{product.title}</h3>
                <div className="c2-price">
                  <span className="c2-price-amount">{product.price}</span>
                  <span>{product.priceNote}</span>
                </div>
                <ul className="c2-list bordered">
                  {product.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {product.description ? <p className="c2-desc">{product.description}</p> : null}
                <a className="c2-btn" data-package={product.title} href={siteHref(product.href)}>
                  Mehr erfahren
                </a>
                <img alt="" className="c2-product" loading="lazy" src={product.image} />
              </article>
            ))}
          </div>
        </div>

        <article className="c2-card c2-bottom-card" id="portraits">
          <h3 className="c2-card-title">{content.bottomProduct.title}</h3>
          <div className="c2-price c2-feature-price">
            <span className="c2-price-amount">{content.bottomProduct.price}</span>
          </div>
          <p className="c2-bottom-desc">
            {content.bottomProduct.description.split("\n").map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </p>
          <a className="c2-btn" data-package={content.bottomProduct.title} href={siteHref(content.bottomProduct.href)}>
            Mehr erfahren
          </a>
          <div
            aria-hidden="true"
            className="c2-landscape"
            style={{ backgroundImage: `url("${content.bottomProduct.image}?v=portrait-card-bg")` }}
          />
        </article>
      </div>
    </section>
  );
}

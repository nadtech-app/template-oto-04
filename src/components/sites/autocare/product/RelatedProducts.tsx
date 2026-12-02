import type { CSSProperties, ReactNode } from "react";
import { SliderButtons } from "@/components/sites/autocare/SliderButtons";

const SECTION = { "--section-margin": "64px 0 64px 0", "--section-margin-mb": "32px 0 32px 0" } as CSSProperties;
const LIST = " embla__container product-list h-inherit [&>div:first-of-type]:-ml-6 [&>div]:pl-6 [&>div]:w-[74vw] md:[&>div]:w-[36vw] xl:[&>div]:w-1/5 [&>div]:flex_0 [&>div]:shrink-0 ";

const Skeleton = () => (
  <div>
    <div className="skeleton__product-grid__item bg-background border border-neutral-50 rounded relative z-10 m-0 h-full ">
      <div className="skeleton__product-grid__item__image aspect-square bg-neutral-50 animate-pulse "></div>
      <div className="skeleton__product-grid__item__body p-2 md:p-4 space-y-2">
        <div className="skeleton__product-grid__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
        <div className="skeleton__product-grid__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
      </div>
    </div>
  </div>
);

type Props = { heading: ReactNode; id?: string; query?: string; limit?: string; recent?: string };

// Skeleton carousel the theme JS fills client-side from `data-query` (or recently viewed ids).
export function RelatedProducts({ heading, id, query, limit, recent }: Props) {
  const slider = (
    <carousel-slider>
      <div className="embla">
        <div className="embla__viewport">
          <div className={LIST}>
            {[0, 1, 2, 3, 4].map((i) => <Skeleton key={i} />)}
          </div>
        </div>
        <SliderButtons />
      </div>
    </carousel-slider>
  );
  const cls = recent ? "section section-products section-related-products" : id ? "section section-products section-equal-price-products" : "section section-related-products section-products";
  return (
    <section id={id} className={cls} style={SECTION}>
      <div className={recent ? "container" : "container "}>
        <div className="section-card">
          <div className="heading-bar py-3 px-5 text-center mb-2">
            <h2 className={recent ? "text-h4 heading font-semibold " : "heading font-semibold "}>{heading}</h2>
          </div>
          {recent ? (
            <recentview-products className="releated-products w-full" data-product={recent} data-limit="8">{slider}</recentview-products>
          ) : (
            <related-products className="releated-products w-full" data-query={query} data-empty-content="Sản phẩm đang được cập nhật" data-limit={limit}>{slider}</related-products>
          )}
        </div>
      </div>
    </section>
  );
}

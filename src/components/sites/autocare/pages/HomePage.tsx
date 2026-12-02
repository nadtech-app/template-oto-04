"use client";
import type { CSSProperties } from "react";
import { ProductCard } from "@/components/sites/autocare/ProductCard";
import { product } from "@/lib/catalog";
import { ArticleCard } from "@/components/sites/autocare/blog/ArticleCard";
import { article } from "@/lib/articles";

export function HomePage() {
  return (
    <>
      <h1 className="hidden">
        EGA Autocare -
      </h1>
      <section className="section-home-banner section " style={{ "--section-padding": "0", "--section-margin": "0 0 64px", "--section-padding-mb": "0", "--section-margin-mb": "0" } as CSSProperties}>
        <slideshow-component>
          <div className="relative slideshow-wrapper bg-no-repeat bg-cover bg-none md:bg-image transition-all ease-linear duration-300">
            <div className=" relative ">
              <div className="w-full">
                <carousel-slider data-autoplay="8000">
                  <div className=" w-full embla overflow-hidden relative">
                    <div className="embla__viewport">
                      <div className="embla__container ">
                        <div className="embla__slide flex-[0_0_100%] overflow-hidden ">
                          <a className="block" href="/bang-gia" title="dai-tiec-km">
                            <picture>
                              <source media="(max-width: 480px)" srcSet="/sites/autocare/mrweb.dktcdn.net/thumb/grande/100/703/182/themes/1157091/assets/home_slider_1.webp" />
                              <img className="block mx-auto w-full banner-image" loading="eager" width={1920} height={800} src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/home_slider_1.webp" alt="dai-tiec-km" fetchPriority="high" />
                            </picture>
                          </a>
                        </div>
                        <div className="embla__slide flex-[0_0_100%] overflow-hidden ">
                          <a className="block" href="/collections/all" title="deal-giam-het-co">
                            <picture>
                              <source media="(max-width: 480px)" srcSet="/sites/autocare/mrweb.dktcdn.net/thumb/grande/100/703/182/themes/1157091/assets/home_slider_2.webp" />
                              <img className="block mx-auto w-full banner-image" loading="lazy" width={1920} height={800} src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/home_slider_2.webp" alt="deal-giam-het-co" fetchPriority="high" />
                            </picture>
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="embla__dots bottom-2 md:absolute md:left-1/2 mt-3 md:mt-0 md:-translate-x-1/2"></div>
                    <div className="embla__buttons md:block dnone">
                      <button className="embla__button embla__button--prev" type="button">
                        <i className="icon fa-solid fa-chevron-left"></i>
                      </button>
                      {" "}
                      <button className="embla__button embla__button--next" type="button">
                        <i className="icon fa-solid fa-chevron-right"></i>
                      </button>
                    </div>
                  </div>
                </carousel-slider>
              </div>
            </div>
          </div>
        </slideshow-component>
      </section>
      <style>{`
/* ── Flash Sale — Promo panel + product grid ── */
/* The section itself carries a Tailwind \`overflow-hidden\` for the non-landing-page
   variant, which clips .fs-wrap's own box-shadow (worst at the corners, where the
   shadow's diagonal reach is largest) — lift that clip for this section only. */
.section-flashsale--single { overflow: visible !important; }

.fs-wrap {
  position: relative;
  background: var(--color-flashsale-bg);
  border-radius: 2.4rem;
  overflow: hidden;
  box-shadow: 0 24px 48px -16px rgba(18,22,28,0.16), 0 4px 12px rgba(18,22,28,0.06);
}

.fs-wrap__inner {
  display: flex;
  align-items: stretch;
}

/* ─── Promo panel (left) — dark surface (brand gunmetal) + crimson accent.
   Optional merchant-uploaded background photo, else solid gunmetal + glow. ─── */
.fs-promo {
  position: relative;
  flex: 0 0 36rem;
  width: 36rem;
  padding: 3.6rem 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 1.8rem;
  background: var(--color-foreground, #12161C);
  
  overflow: hidden;
}

/* soft accent glow (no bg photo) / darkening scrim (with bg photo), so text stays legible */
.fs-promo::before {
  content: '';
  position: absolute;
  inset: 0;
  
  background: radial-gradient(circle at 100% 0%, color-mix(in srgb, var(--color-flashsale-accent) 30%, transparent) 0%, transparent 55%);
  
  pointer-events: none;
}

.fs-promo > * { position: relative; z-index: 1; }

.fs-promo__badge {
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  gap: 0.6rem;
  padding: 0.8rem 1.6rem;
  border-radius: 0.8rem;
  
  border: 1px solid color-mix(in srgb, var(--color-flashsale-accent) 70%, #000);
  color: #fff;
  font-size: 1.3rem;
  font-weight: 700;
}

.fs-promo__title {
  margin: 0;
  font-family: var(--font-headings-family);
  font-weight: 800;
  font-style: italic;
  text-transform: uppercase;
  letter-spacing: -0.01em;
}
.fs-promo__title-line1 {
  display: block;
  font-size: 4.2rem;
  line-height: 1;
}
.fs-promo__title-light { color: var(--color-flashsale-title); }
.fs-promo__title-accent { color: var(--color-flashsale-accent); margin-left: 0.6rem; }
.fs-promo__title-line2 {
  position: relative;
  display: block;
  margin-top: 0.6rem;
  font-size: 6rem;
  line-height: 1;
  color: var(--color-flashsale-accent);
  text-shadow: 0 2px 28px color-mix(in srgb, var(--color-flashsale-accent) 55%, transparent);
}
.fs-promo__sparkle {
  position: absolute;
  top: -0.6rem;
  right: -1.6rem;
  font-size: 2.4rem;
  font-style: normal;
  filter: drop-shadow(0 0 6px color-mix(in srgb, var(--color-flashsale-accent) 70%, transparent));
}

/* Countdown — dark translucent cells, white numbers, red ":" separators.
   Flex (not grid): DOM order is item/dot/item/dot/item, so a plain row keeps
   the colons inline between cells regardless of 3 vs 4 items (no "days"). */
.fs-promo__timer countdown-timer,
.fs-promo__timer .flashsale__countdown-timer,
.fs-promo__timer .flashsale__countdown {
  display: flex !important;
  flex-direction: column !important;
  align-items: stretch !important;
  width: 100% !important;
  gap: 0.6rem;
}
.fs-promo__timer .ega-badge-ctd {
  display: flex !important;
  align-items: center;
  gap: 0.8rem;
  width: 100%;
}
.fs-promo__timer .ega-badge-ctd__item {
  width: auto !important;
  flex: 1 1 0 !important;
  display: flex !important;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.2rem;
  padding: 1rem 0.4rem !important;
  border-radius: 1rem !important;
  background: rgba(255,255,255,0.08) !important;
  border: 1px solid rgba(255,255,255,0.1);
}
.fs-promo__timer .ega-badge-ctd__h {
  font-size: 2.2rem !important;
  font-weight: 700;
  color: #fff;
}
.fs-promo__timer .ega-badge-ctd__item span {
  font-size: 1.1rem;
  color: #fff;
  opacity: 0.55;
  text-transform: lowercase;
}
.fs-promo__timer .ega-badge-dot {
  flex: 0 0 auto;
  color: var(--color-flashsale-accent);
  font-weight: 700;
  font-size: 2rem;
}
.fs-promo__timer .flashsale__countdown-label { display: none; }

/* Gift callout — thin solid outline on the dark panel */
.fs-promo__gift {
  display: flex;
  align-items: center;
  gap: 1.2rem;
  padding: 1.4rem;
  border-radius: 1.4rem;
  background: rgba(0,0,0,0.2);
  border: 1px solid rgba(255,255,255,0.16);
}
.fs-promo__gift-icon {
  flex-shrink: 0;
  width: 4rem;
  height: 4rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 1rem;
  background: var(--color-flashsale-accent);
  color: #fff;
  font-size: 1.8rem;
}
.fs-promo__gift-title {
  font-weight: 700;
  font-size: 1.3rem;
  text-transform: uppercase;
  color: var(--color-flashsale-title);
  line-height: 1.3;
}
.fs-promo__gift-subtitle {
  font-size: 1.2rem;
  color: var(--color-flashsale-title);
  opacity: 0.6;
  margin-top: 0.2rem;
}

.fs-promo__cta {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  padding: 1.4rem;
  border-radius: 1.2rem;
  background: var(--color-flashsale-accent);
  color: #fff;
  font-weight: 600;
  font-size: 1.4rem;
  text-decoration: none;
  transition: opacity 0.2s ease;
}
.fs-promo__cta:hover { opacity: 0.9; }

/* ─── Products (right) ─── */
.fs-products {
  flex: 1 1 auto;
  min-width: 0;
  padding: 2.4rem;
  display: flex;
  align-items: center;
}
.fs-products > * { width: 100%; }

/* Show ~3.5 cards on desktop (peek effect) instead of the default 25%-per-item.
   custom.css already forces \`.section-flashsale .flashsale__item\` to 25% via
   width+max-width+flex, all !important, at this same breakpoint — same
   specificity (0,2,0) as a plain \`.fs-products .flashsale__item\` override, so
   the winner would depend on stylesheet order. Adding \`.section-flashsale\` to
   the selector bumps specificity to 0,3,0 and guarantees this wins, and all
   three properties must be re-set since flex-basis (via the \`flex\` shorthand)
   takes priority over \`width\` in a flex item regardless. */
@media (min-width: 1024px) {
  .section-flashsale .fs-products .flashsale__item {
    width: 28.5714% !important;
    max-width: 28.5714% !important;
    flex: 0 0 28.5714% !important;
  }
}
/* 1024-1279px: panel trái hẹp lại + ~2.3 card để card đủ rộng, giá dài không bị tràn */
@media (min-width: 1024px) and (max-width: 1279px) {
  .fs-promo {
    flex-basis: 30rem;
    width: 30rem;
    padding: 3.2rem 2.4rem;
  }
  .section-flashsale .fs-products .flashsale__item {
    width: 43.4783% !important;
    max-width: 43.4783% !important;
    flex: 0 0 43.4783% !important;
  }
}

/* Dot chưa active lấy theo màu chữ flashsale (tương phản với nền đã cấu hình) nên nền sáng hay tối đều nhìn thấy */
.fs-wrap .embla__dot { background-color: color-mix(in srgb, var(--color-flashsale-title) 35%, transparent); }
.fs-wrap .embla__dot--selected { background-color: var(--color-flashsale-accent); }

/* Mobile */
@media (max-width: 1023px) {
  .fs-wrap { border-radius: 1.6rem; }
  .fs-wrap__inner { flex-direction: column; }
  .fs-promo {
    flex: 1 1 auto;
    width: 100%;
    padding: 2.4rem 2rem;
  }
  .fs-promo__title-line1 { font-size: 3.2rem; }
  .fs-promo__title-line2 { font-size: 4.4rem; }
  .fs-products { padding: 1.6rem 1.2rem 2rem; }
}

@media (max-width: 767px) {
  .fs-promo__gift { flex-direction: row; }
  .fs-promo__title-line1 { font-size: 2.8rem; }
  .fs-promo__title-line2 { font-size: 3.6rem; }
}
`}</style>
      <section className="section section-flashsale section-flashsale--single relative overflow-hidden w-full" id="section-flashsale-0" style={{ "--section-margin": "64px 0 64px", "--section-margin-mb": "32px 0 32px", "--color-flashsale-bg": "#12161C", "--color-flashsale-title": "#ffffff", "--color-flashsale-accent": "#F5A623", "--color-flashsale-timer-bg": "#ffffff", "--color-flashsale-timer": "#F5A623", "--color-flashsale-process": "#141414", "--section-padding": "0", "--section-padding-mb": "0" } as CSSProperties}>
        <flashsale-section data-not-started="show" data-id="section-flashsale-0" data-ended="show">
          <div className="container">
            <div className="fs-wrap">
              <div className="fs-wrap__inner">
                <aside className="fs-promo">
                  <span className="fs-promo__badge">
                    ⚡ Ưu đãi giới hạn
                  </span>
                  <h2 className="fs-promo__title flashsale-heading">
                    <a href="/collections/all" style={{ color: "inherit", textDecoration: "none" }}>
                      <span className="fs-promo__title-line1">
                        <span className="fs-promo__title-light">
                          Flash
                        </span>
                        {" "}
                        <span className="fs-promo__title-accent">
                          Sale
                        </span>
                        {" "}
                      </span>
                      {" "}
                      <span className="fs-promo__title-line2">
                        <b>
                          50%
                        </b>
                        <i className="fs-promo__sparkle">
                          ✨
                        </i>
                      </span>
                    </a>
                  </h2>
                  <div className="fs-promo__timer">
                    <countdown-timer data-id="section-flashsale-0" data-countdown-type="hours" data-start-date="04/12/2025" data-start-time="08:00:00" data-end-time="23:59:59" data-week="0,1,2,3,4,5,6">
                      <div className="flashsale__countdown-timer flashsale__countdown-wrapper flex items-center gap-2 md:gap-5 lg:w-auto w-full justify-center">
                        <span className="flashsale__countdown-label text-center hidden" data-label="not-started">
                          Chương trình sẽ bắt đầu sau
                        </span>
                        <span className="flashsale__countdown-label text-center hidden" data-label="ongoing">
                          Ưu đãi sẽ kết thúc sau:
                        </span>
                        <span className="flashsale__countdown-label text-center hidden" data-label="ended">
                          Chương trình đã kết thúc
                        </span>
                        <div className="flashsale__countdown hidden"></div>
                      </div>
                    </countdown-timer>
                  </div>
                  <div className="fs-promo__gift">
                    <span className="fs-promo__gift-icon">
                      <i className="icon fa-solid fa-gift"></i>
                    </span>
                    <div>
                      <div className="fs-promo__gift-title">
                        Nhiều quà tặng hấp dẫn
                      </div>
                      <div className="fs-promo__gift-subtitle">
                        Chỉ áp dụng tại Tp.HCM và Hà Nội
                      </div>
                    </div>
                  </div>
                  <a href="/collections/all" className="fs-promo__cta">
                    Xem tất cả ưu đãi{" "}
                    <i className="icon fa-solid fa-arrow-right"></i>
                  </a>
                </aside>
                <div className="fs-products">
                  <carousel-slider>
                    <div className="embla px-0 overflow-hidden ">
                      <div className="embla__viewport">
                        <div className=" embla__container h-inherit md:flex-nowrap -ml-2 md:-ml-4">
                          <div className="relative h-inherit flashsale__item embla__slide w-[65.5%] md:w-1/3 lg:w-1/5 flex-shrink-0 flex-grow-0 pl-2 md:pl-4">
                            <ProductCard p={product("dem-hoi-ghe-sau-xe-7-cho")} stock={{"section":"section-flashsale-0","managed":true,"maxQty":"50","realQty":"8"}} />
                          </div>
                          <div className="relative h-inherit flashsale__item embla__slide w-[65.5%] md:w-1/3 lg:w-1/5 flex-shrink-0 flex-grow-0 pl-2 md:pl-4">
                            <ProductCard p={product("michelin-m2566-bom-lop")} stock={{"section":"section-flashsale-0","maxQty":"","realQty":"0"}} />
                          </div>
                          <div className="relative h-inherit flashsale__item embla__slide w-[65.5%] md:w-1/3 lg:w-1/5 flex-shrink-0 flex-grow-0 pl-2 md:pl-4">
                            <ProductCard p={product("70mai-t05-cam-bien-ap-suat-lop")} stock={{"section":"section-flashsale-0","maxQty":"","realQty":"0"}} />
                          </div>
                          <div className="relative h-inherit flashsale__item embla__slide w-[65.5%] md:w-1/3 lg:w-1/5 flex-shrink-0 flex-grow-0 pl-2 md:pl-4">
                            <ProductCard p={product("lot-ghe-hat-go-4-mua")} stock={{"section":"section-flashsale-0","maxQty":"","realQty":"0"}} />
                          </div>
                          <div className="relative h-inherit flashsale__item embla__slide w-[65.5%] md:w-1/3 lg:w-1/5 flex-shrink-0 flex-grow-0 pl-2 md:pl-4">
                            <ProductCard p={product("bo-goi-tua-dau-lung-boc-da")} stock={{"section":"section-flashsale-0","maxQty":"","realQty":"0"}} />
                          </div>
                          <div className="relative h-inherit flashsale__item embla__slide w-[65.5%] md:w-1/3 lg:w-1/5 flex-shrink-0 flex-grow-0 pl-2 md:pl-4">
                            <ProductCard p={product("sparco-goi-tua-dau")} stock={{"section":"section-flashsale-0","maxQty":"","realQty":"0"}} />
                          </div>
                          <div className="relative h-inherit flashsale__item embla__slide w-[65.5%] md:w-1/3 lg:w-1/5 flex-shrink-0 flex-grow-0 pl-2 md:pl-4">
                            <ProductCard p={product("thung-dung-do-gap-gon-oto")} stock={{"section":"section-flashsale-0","maxQty":"","realQty":"0"}} />
                          </div>
                          <div className="relative h-inherit flashsale__item embla__slide w-[65.5%] md:w-1/3 lg:w-1/5 flex-shrink-0 flex-grow-0 pl-2 md:pl-4">
                            <ProductCard p={product("luoi-quay-chong-chuot-oto")} stock={{"section":"section-flashsale-0","maxQty":"","realQty":"0"}} />
                          </div>
                          <div className="relative h-inherit flashsale__item embla__slide w-[65.5%] md:w-1/3 lg:w-1/5 flex-shrink-0 flex-grow-0 pl-2 md:pl-4">
                            <ProductCard p={product("tam-che-nang-kinh-lai-3-lop")} stock={{"section":"section-flashsale-0","maxQty":"","realQty":"0"}} />
                          </div>
                          <div className="relative h-inherit flashsale__item embla__slide w-[65.5%] md:w-1/3 lg:w-1/5 flex-shrink-0 flex-grow-0 pl-2 md:pl-4">
                            <ProductCard p={product("guardshield-bat-phu-oxford-4d")} stock={{"section":"section-flashsale-0","maxQty":"","realQty":"0"}} />
                          </div>
                        </div>
                      </div>
                      <div className="embla__buttons dnone md:block">
                        <button className="embla__button embla__button--prev " type="button">
                          <i className="icon fa-solid fa-chevron-left"></i>
                        </button>
                        {" "}
                        <button className="embla__button embla__button--next " type="button">
                          <i className="icon fa-solid fa-chevron-right"></i>
                        </button>
                      </div>
                    </div>
                  </carousel-slider>
                </div>
              </div>
            </div>
          </div>
        </flashsale-section>
      </section>
      <section className="section section-coupons" style={{ "--section-padding": "0", "--section-margin": "64px 0 64px", "--section-padding-mb": "0", "--section-margin-mb": "30px 0 30px" } as CSSProperties}>
        <div className="container ">
          <div className="section-card">
            <div className="heading-bar text-left">
              <h2 className=" heading w-auto ">
                Mã ưu đãi{" "}
                <span>
                  dành cho bạn
                </span>
              </h2>
              <p className="heading-subtitle">
                Áp dụng ngay khi thanh toán, cập nhật liên tục theo tuần.
              </p>
            </div>
            <carousel-slider>
              <div className="embla relative w-full" style={{ "--coupon-items-per-row": "4" } as CSSProperties}>
                <div className="embla__viewport">
                  <div className="embla__container max-w-max h-auto py-4 [&>div]:pl-2 [&>div]:w-[80%] md:[&>div]:w-1/2 xl:[&>div]:w-1/3">
                    <div className="embla__slide grow-0 shrink-0 w-full md:w-[40%] px-3">
                      <coupon-item>
                        <div className="coupon-item cursor-pointer" data-portal="#coupon-modal">
                          <div className="coupon-ticket js-coupon-expiry" data-expired-date="31/12/2026-23:59">
                            <div className="coupon-ticket__top">
                              <div className="coupon-ticket__icon" aria-hidden="true">
                                <i className="fa-solid fa-gift coupon-ticket__icon-svg" style={{ display: "block", fontSize: "24px" }} aria-hidden="true"></i>
                              </div>
                              <span className="coupon-ticket__info" aria-hidden="true">
                                <i className="fa-solid fa-circle-info" style={{ fontSize: "12px" }} aria-hidden="true"></i>
                              </span>
                            </div>
                            <div className="coupon-ticket__body">
                              <p className="coupon-ticket__title coupon-title">
                                Giảm 15%
                              </p>
                              <p className="coupon-ticket__desc">
                                Đơn từ 1 triệu · tối đa 150K
                              </p>
                              <p className="coupon-ticket__meta">
                                HSD: 31/12/2026 23:59
                                <span className="coupon-expiry"></span>
                              </p>
                            </div>
                            <div className="coupon-ticket__divider" aria-hidden="true">
                              <span className="coupon-ticket__notch coupon-ticket__notch--left"></span>
                              <span className="coupon-ticket__notch coupon-ticket__notch--right"></span>
                            </div>
                            <div className="coupon-ticket__footer">
                              <div className="coupon-ticket__code">
                                <i className="fa-solid fa-tag" style={{ fontSize: "14px" }} aria-hidden="true"></i>
                                {" "}
                                <span>
                                  SALE15
                                </span>
                              </div>
                              <copy-button data-copied-text="Đã sao chép!" onClick={(e) => e.stopPropagation()}>
                                <input type="hidden" value="SALE15" />
                                <button type="button" className="coupon-ticket__copy-btn copy-button btn">
                                  <span>
                                    Copy
                                  </span>
                                </button>
                              </copy-button>
                            </div>
                            <div className="coupon-item__rules hidden">
                              {"Áp dụng cho dịch vụ & phụ kiện chăm xe\\nKhông áp dụng sản phẩm đang sale\\nMỗi khách dùng 1 lần"}
                            </div>
                          </div>
                        </div>
                      </coupon-item>
                    </div>
                    <div className="embla__slide grow-0 shrink-0 w-full md:w-[40%] px-3">
                      <coupon-item>
                        <div className="coupon-item cursor-pointer" data-portal="#coupon-modal">
                          <div className="coupon-ticket js-coupon-expiry" data-expired-date="30/09/2026-23:59">
                            <div className="coupon-ticket__top">
                              <div className="coupon-ticket__icon" aria-hidden="true">
                                <i className="fa-solid fa-gift coupon-ticket__icon-svg" style={{ display: "block", fontSize: "24px" }} aria-hidden="true"></i>
                              </div>
                              <span className="coupon-ticket__info" aria-hidden="true">
                                <i className="fa-solid fa-circle-info" style={{ fontSize: "12px" }} aria-hidden="true"></i>
                              </span>
                            </div>
                            <div className="coupon-ticket__body">
                              <p className="coupon-ticket__title coupon-title">
                                Giảm 10%
                              </p>
                              <p className="coupon-ticket__desc">
                                Đơn từ 500K · tối đa 100K
                              </p>
                              <p className="coupon-ticket__meta">
                                HSD: 30/09/2026 23:59
                                <span className="coupon-expiry"></span>
                              </p>
                            </div>
                            <div className="coupon-ticket__divider" aria-hidden="true">
                              <span className="coupon-ticket__notch coupon-ticket__notch--left"></span>
                              <span className="coupon-ticket__notch coupon-ticket__notch--right"></span>
                            </div>
                            <div className="coupon-ticket__footer">
                              <div className="coupon-ticket__code">
                                <i className="fa-solid fa-tag" style={{ fontSize: "14px" }} aria-hidden="true"></i>
                                {" "}
                                <span>
                                  SALE10
                                </span>
                              </div>
                              <copy-button data-copied-text="Đã sao chép!" onClick={(e) => e.stopPropagation()}>
                                <input type="hidden" value="SALE10" />
                                <button type="button" className="coupon-ticket__copy-btn copy-button btn">
                                  <span>
                                    Copy
                                  </span>
                                </button>
                              </copy-button>
                            </div>
                            <div className="coupon-item__rules hidden">
                              Áp dụng toàn bộ sản phẩm
                              <br />
                              {" "}Không cộng gộp với mã khác
                            </div>
                          </div>
                        </div>
                      </coupon-item>
                    </div>
                    <div className="embla__slide grow-0 shrink-0 w-full md:w-[40%] px-3">
                      <coupon-item>
                        <div className="coupon-item cursor-pointer" data-portal="#coupon-modal">
                          <div className="coupon-ticket js-coupon-expiry" data-expired-date="31/12/2026-23:59">
                            <div className="coupon-ticket__top">
                              <div className="coupon-ticket__icon" aria-hidden="true">
                                <i className="fa-solid fa-gift coupon-ticket__icon-svg" style={{ display: "block", fontSize: "24px" }} aria-hidden="true"></i>
                              </div>
                              <span className="coupon-ticket__info" aria-hidden="true">
                                <i className="fa-solid fa-circle-info" style={{ fontSize: "12px" }} aria-hidden="true"></i>
                              </span>
                            </div>
                            <div className="coupon-ticket__body">
                              <p className="coupon-ticket__title coupon-title">
                                Miễn phí vận chuyển
                              </p>
                              <p className="coupon-ticket__desc">
                                Đơn từ 1 triệu · toàn quốc
                              </p>
                              <p className="coupon-ticket__meta">
                                HSD: 31/12/2026 23:59
                                <span className="coupon-expiry"></span>
                              </p>
                            </div>
                            <div className="coupon-ticket__divider" aria-hidden="true">
                              <span className="coupon-ticket__notch coupon-ticket__notch--left"></span>
                              <span className="coupon-ticket__notch coupon-ticket__notch--right"></span>
                            </div>
                            <div className="coupon-ticket__footer">
                              <div className="coupon-ticket__code">
                                <i className="fa-solid fa-tag" style={{ fontSize: "14px" }} aria-hidden="true"></i>
                                {" "}
                                <span>
                                  FREESHIP
                                </span>
                              </div>
                              <copy-button data-copied-text="Đã sao chép!" onClick={(e) => e.stopPropagation()}>
                                <input type="hidden" value="FREESHIP" />
                                <button type="button" className="coupon-ticket__copy-btn copy-button btn">
                                  <span>
                                    Copy
                                  </span>
                                </button>
                              </copy-button>
                            </div>
                            <div className="coupon-item__rules hidden">
                              Áp dụng mọi tỉnh thành
                              <br />
                              {" "}Không áp dụng đơn giao hoả tốc
                            </div>
                          </div>
                        </div>
                      </coupon-item>
                    </div>
                    <div className="embla__slide grow-0 shrink-0 w-full md:w-[40%] px-3">
                      <coupon-item>
                        <div className="coupon-item cursor-pointer" data-portal="#coupon-modal">
                          <div className="coupon-ticket js-coupon-expiry" data-expired-date="31/12/2026-23:59">
                            <div className="coupon-ticket__top">
                              <div className="coupon-ticket__icon" aria-hidden="true">
                                <i className="fa-solid fa-gift coupon-ticket__icon-svg" style={{ display: "block", fontSize: "24px" }} aria-hidden="true"></i>
                              </div>
                              <span className="coupon-ticket__info" aria-hidden="true">
                                <i className="fa-solid fa-circle-info" style={{ fontSize: "12px" }} aria-hidden="true"></i>
                              </span>
                            </div>
                            <div className="coupon-ticket__body">
                              <p className="coupon-ticket__title coupon-title">
                                Freeship nội thành HCM
                              </p>
                              <p className="coupon-ticket__desc">
                                Đơn từ 500K · giao trong 24h
                              </p>
                              <p className="coupon-ticket__meta">
                                HSD: 31/12/2026 23:59
                                <span className="coupon-expiry"></span>
                              </p>
                            </div>
                            <div className="coupon-ticket__divider" aria-hidden="true">
                              <span className="coupon-ticket__notch coupon-ticket__notch--left"></span>
                              <span className="coupon-ticket__notch coupon-ticket__notch--right"></span>
                            </div>
                            <div className="coupon-ticket__footer">
                              <div className="coupon-ticket__code">
                                <i className="fa-solid fa-tag" style={{ fontSize: "14px" }} aria-hidden="true"></i>
                                {" "}
                                <span>
                                  SHIPHCM
                                </span>
                              </div>
                              <copy-button data-copied-text="Đã sao chép!" onClick={(e) => e.stopPropagation()}>
                                <input type="hidden" value="SHIPHCM" />
                                <button type="button" className="coupon-ticket__copy-btn copy-button btn">
                                  <span>
                                    Copy
                                  </span>
                                </button>
                              </copy-button>
                            </div>
                            <div className="coupon-item__rules hidden">
                              Chỉ áp dụng các quận nội thành
                              <br />
                              {" "}Đặt trước 17h giao trong ngày
                            </div>
                          </div>
                        </div>
                      </coupon-item>
                    </div>
                    <div className="embla__slide grow-0 shrink-0 w-full md:w-[40%] px-3">
                      <coupon-item>
                        <div className="coupon-item cursor-pointer" data-portal="#coupon-modal">
                          <div className="coupon-ticket js-coupon-expiry" data-expired-date="30/11/2026-23:59">
                            <div className="coupon-ticket__top">
                              <div className="coupon-ticket__icon" aria-hidden="true">
                                <i className="fa-solid fa-gift coupon-ticket__icon-svg" style={{ display: "block", fontSize: "24px" }} aria-hidden="true"></i>
                              </div>
                              <span className="coupon-ticket__info" aria-hidden="true">
                                <i className="fa-solid fa-circle-info" style={{ fontSize: "12px" }} aria-hidden="true"></i>
                              </span>
                            </div>
                            <div className="coupon-ticket__body">
                              <p className="coupon-ticket__title coupon-title">
                                Giảm 200K
                              </p>
                              <p className="coupon-ticket__desc">
                                Đơn dịch vụ từ 2 triệu
                              </p>
                              <p className="coupon-ticket__meta">
                                HSD: 30/11/2026 23:59
                                <span className="coupon-expiry"></span>
                              </p>
                            </div>
                            <div className="coupon-ticket__divider" aria-hidden="true">
                              <span className="coupon-ticket__notch coupon-ticket__notch--left"></span>
                              <span className="coupon-ticket__notch coupon-ticket__notch--right"></span>
                            </div>
                            <div className="coupon-ticket__footer">
                              <div className="coupon-ticket__code">
                                <i className="fa-solid fa-tag" style={{ fontSize: "14px" }} aria-hidden="true"></i>
                                {" "}
                                <span>
                                  DETAIL200
                                </span>
                              </div>
                              <copy-button data-copied-text="Đã sao chép!" onClick={(e) => e.stopPropagation()}>
                                <input type="hidden" value="DETAIL200" />
                                <button type="button" className="coupon-ticket__copy-btn copy-button btn">
                                  <span>
                                    Copy
                                  </span>
                                </button>
                              </copy-button>
                            </div>
                            <div className="coupon-item__rules hidden">
                              Chỉ áp dụng gói dịch vụ cao cấp\nKhông áp dụng dịch vụ lẻ
                            </div>
                          </div>
                        </div>
                      </coupon-item>
                    </div>
                    <div className="embla__slide grow-0 shrink-0 w-full md:w-[40%] px-3">
                      <coupon-item>
                        <div className="coupon-item cursor-pointer" data-portal="#coupon-modal">
                          <div className="coupon-ticket js-coupon-expiry" data-expired-date="31/08/2026-23:59">
                            <div className="coupon-ticket__top">
                              <div className="coupon-ticket__icon" aria-hidden="true">
                                <i className="fa-solid fa-gift coupon-ticket__icon-svg" style={{ display: "block", fontSize: "24px" }} aria-hidden="true"></i>
                              </div>
                              <span className="coupon-ticket__info" aria-hidden="true">
                                <i className="fa-solid fa-circle-info" style={{ fontSize: "12px" }} aria-hidden="true"></i>
                              </span>
                            </div>
                            <div className="coupon-ticket__body">
                              <p className="coupon-ticket__title coupon-title">
                                Giảm 5% cho khách mới
                              </p>
                              <p className="coupon-ticket__desc">
                                Cho đơn hàng đầu tiên
                              </p>
                              <p className="coupon-ticket__meta">
                                HSD: 31/08/2026 23:59
                                <span className="coupon-expiry"></span>
                              </p>
                            </div>
                            <div className="coupon-ticket__divider" aria-hidden="true">
                              <span className="coupon-ticket__notch coupon-ticket__notch--left"></span>
                              <span className="coupon-ticket__notch coupon-ticket__notch--right"></span>
                            </div>
                            <div className="coupon-ticket__footer">
                              <div className="coupon-ticket__code">
                                <i className="fa-solid fa-tag" style={{ fontSize: "14px" }} aria-hidden="true"></i>
                                {" "}
                                <span>
                                  NEWBIE5
                                </span>
                              </div>
                              <copy-button data-copied-text="Đã sao chép!" onClick={(e) => e.stopPropagation()}>
                                <input type="hidden" value="NEWBIE5" />
                                <button type="button" className="coupon-ticket__copy-btn copy-button btn">
                                  <span>
                                    Copy
                                  </span>
                                </button>
                              </copy-button>
                            </div>
                            <div className="coupon-item__rules hidden">
                              Chỉ dành cho khách mua lần đầu
                              <br />
                              {" "}Không cộng gộp với mã khác
                            </div>
                          </div>
                        </div>
                      </coupon-item>
                    </div>
                  </div>
                  <div className="embla__dots mt-3 hidden"></div>
                  <div className="embla__buttons dnone md:block">
                    <button className="embla__button embla__button--prev" type="button">
                      <i className="icon fa-solid fa-chevron-left"></i>
                    </button>
                    {" "}
                    <button className="embla__button embla__button--next" type="button">
                      <i className="icon fa-solid fa-chevron-right"></i>
                    </button>
                  </div>
                </div>
              </div>
            </carousel-slider>
          </div>
        </div>
      </section>
      <section className="section section-products-slider product_slider_2" style={{ "--section-padding": "0", "--section-margin": "0 0 64px", "--section-padding-mb": "0", "--section-margin-mb": "0px 0 32px" } as CSSProperties}>
        <div className="container ">
          <div className="section-card">
            <div className="mb-[3.2rem]">
              <div className="heading-bar text-left">
                <h2 className=" heading w-auto ">
                  <a className="link" href="/dich-vu" title="DỊCH VỤ <span>CHĂM SÓC XE</span>">
                    DỊCH VỤ{" "}
                    <span>
                      CHĂM SÓC XE
                    </span>
                  </a>
                </h2>
                <p className="heading-subtitle">
                  Tận tâm chăm sóc – Giữ trọn giá trị – Khẳng định đẳng cấp.
                </p>
              </div>
            </div>
            <carousel-slider>
              <div className="embla">
                <div className="embla__viewport">
                  <div className=" embla__container product-list h-inherit [&>div]:pl-6 [&>div]:w-[61.3%] md:[&>div]:w-[27%] xl:[&>div]:w-1/5 [&>div]:flex_0 [&>div]:shrink-0 ">
                    <div className="embla__slide ">
                      <ProductCard p={product("rua-xe-detailing")} />
                    </div>
                    <div className="embla__slide ">
                      <ProductCard p={product("khu-mui-diet-khuan-ozone")} />
                    </div>
                    <div className="embla__slide ">
                      <ProductCard p={product("detailing-noi-that-cao-cap")} />
                    </div>
                    <div className="embla__slide ">
                      <ProductCard p={product("danh-bong-phuc-hoi-son")} />
                    </div>
                    <div className="embla__slide ">
                      <ProductCard p={product("dan-phim-cach-nhiet")} />
                    </div>
                    <div className="embla__slide ">
                      <ProductCard p={product("ev-clean-refresh")} />
                    </div>
                    <div className="embla__slide ">
                      <ProductCard p={product("dan-ppf-nhap-khau")} />
                    </div>
                    <div className="embla__slide ">
                      <ProductCard p={product("phu-ceramic-cao-cap")} />
                    </div>
                  </div>
                </div>
                <div className="embla__buttons">
                  <button className="embla__button embla__button--prev dnone md:flex" type="button" onClick={(e) => e.stopPropagation()}>
                    <i className="icon fa-solid fa-chevron-left"></i>
                  </button>
                  {" "}
                  <button className="embla__button embla__button--next dnone md:flex" type="button" onClick={(e) => e.stopPropagation()}>
                    <i className="icon fa-solid fa-chevron-right"></i>
                  </button>
                </div>
              </div>
            </carousel-slider>
            <div className="text-center mt-4 block">
              <a href="/dich-vu" className="btn btn--primary w-full lg:w-auto lg:min-w-[320px] inline-flex items-center justify-center gap-2 py-3 mt-6 text-base font-semibold md:mt-6" title="Xem tất cả">
                Xem tất cả
                <i className="icon fa-solid fa-chevron-right"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-process-steps" style={{ "--section-padding": "0", "--section-margin": "40px 0 40px", "--section-padding-mb": "0", "--section-margin-mb": "24px 0 24px", "--process-bg-color": "#000000", "--process-accent-color": "#F5A623", "--process-heading-color": "#ffffff", "--process-desc-color": "#C9CED3" } as CSSProperties}>
        <div className="container">
          <div className="process-hero">
            <div className="process-hero__text">
              <span className="process-steps__kicker">
                QUY TRÌNH 6 BƯỚC
              </span>
              <h2 className="process-steps__heading">
                Quy trình chuyên nghiệp
              </h2>
              <p className="process-steps__subheading">
                Minh bạch, chuẩn hoá từng bước để bạn hoàn toàn yên tâm.
              </p>
            </div>
            <reveal-on-scroll className="process-hero__car">
              <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/process_steps_hero_car.webp" alt="Quy trình chuyên nghiệp" loading="lazy" width={1140} height={461} />
            </reveal-on-scroll>
          </div>
          <div className="process-steps-row" style={{ "--process-cols": "5" } as CSSProperties}>
            <div className="process-step">
              <div className="process-step__hexwrap">
                <div className="process-step__hex">
                  <i className="fa-solid fa-magnifying-glass" style={{ fontSize: "72px" }} aria-label="Tiếp nhận & tư vấn" role="img"></i>
                </div>
              </div>
              <div className="process-step__card">
                <span className="process-step__num">
                  BƯỚC 01
                </span>
                <h3 className="process-step__title">
                  {"Tiếp nhận & tư vấn"}
                </h3>
                <p className="process-step__desc">
                  Kiểm tra tình trạng xe, tư vấn gói dịch vụ phù hợp nhất.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__hexwrap">
                <div className="process-step__hex">
                  <i className="fa-regular fa-file-lines" style={{ fontSize: "72px" }} aria-label="Báo giá minh bạch" role="img"></i>
                </div>
              </div>
              <div className="process-step__card">
                <span className="process-step__num">
                  BƯỚC 02
                </span>
                <h3 className="process-step__title">
                  Báo giá minh bạch
                </h3>
                <p className="process-step__desc">
                  Báo giá chi tiết từng hạng mục, cam kết không phát sinh.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__hexwrap">
                <div className="process-step__hex">
                  <i className="fa-solid fa-arrows-rotate" style={{ fontSize: "72px" }} aria-label="Vệ sinh & chuẩn bị" role="img"></i>
                </div>
              </div>
              <div className="process-step__card">
                <span className="process-step__num">
                  BƯỚC 03
                </span>
                <h3 className="process-step__title">
                  {"Vệ sinh & chuẩn bị"}
                </h3>
                <p className="process-step__desc">
                  Rửa và làm sạch bề mặt kỹ trước khi thi công.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__hexwrap">
                <div className="process-step__hex">
                  <i className="fa-solid fa-sliders" style={{ fontSize: "72px" }} aria-label="Thi công chuyên nghiệp" role="img"></i>
                </div>
              </div>
              <div className="process-step__card">
                <span className="process-step__num">
                  BƯỚC 04
                </span>
                <h3 className="process-step__title">
                  Thi công chuyên nghiệp
                </h3>
                <p className="process-step__desc">
                  Kỹ thuật viên tay nghề cao thực hiện theo quy trình chuẩn.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__hexwrap">
                <div className="process-step__hex">
                  <i className="fa-solid fa-check" style={{ fontSize: "72px" }} aria-label="Kiểm tra chất lượng" role="img"></i>
                </div>
              </div>
              <div className="process-step__card">
                <span className="process-step__num">
                  BƯỚC 05
                </span>
                <h3 className="process-step__title">
                  Kiểm tra chất lượng
                </h3>
                <p className="process-step__desc">
                  QC từng hạng mục, đảm bảo hoàn thiện trước khi bàn giao.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-before-after overflow-hidden" style={{ "--section-padding": "0", "--section-margin": "64px 0 64px", "--section-padding-mb": "0", "--section-margin-mb": "32px 0 32px", "--ba-section-bg": "transparent", backgroundColor: "var(--ba-section-bg)" } as CSSProperties}>
        <div className="container">
          <div className="heading-bar ">
            <h2 className=" heading w-auto ">
              {"Trước & Sau khi chăm sóc"}
            </h2>
          </div>
          <p className="ba__subheading text-center text-neutral-300 max-w-[52rem] mx-auto -mt-2 mb-6">
            Kéo thanh trượt để thấy khác biệt rõ rệt sau khi sử dụng dịch vụ.
          </p>
          <reveal-on-scroll className="ba-grid grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            <before-after className="before-after reveal-item" style={{ "--i": "0" } as CSSProperties}>
              <div className="before-after__frame">
                <div className="before-after__img before-after__before" style={{ backgroundImage: "url('/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/ba_item_1_before.webp')" }}>
                  <span className="before-after__label before-after__label--before">
                    Trước
                  </span>
                </div>
                <div className="before-after__img before-after__after" style={{ backgroundImage: "url('/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/ba_item_1_after.webp')" }}>
                  <span className="before-after__label before-after__label--after">
                    Sau
                  </span>
                </div>
                <div className="before-after__divider">
                  <div className="before-after__handle">
                    <i className="icon fa-solid fa-chevron-right"></i>
                    <i className="icon fa-solid fa-chevron-right before-after__handle-left"></i>
                  </div>
                </div>
                <input type="range" className="before-after__range" min="0" max="100" defaultValue="50" aria-label="Kéo để so sánh trước và sau" />
              </div>
              <p className="before-after__caption">
                {"Đánh bóng & phục hồi sơn"}
              </p>
            </before-after>
            <before-after className="before-after reveal-item" style={{ "--i": "1" } as CSSProperties}>
              <div className="before-after__frame">
                <div className="before-after__img before-after__before" style={{ backgroundImage: "url('/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/ba_item_2_before.webp')" }}>
                  <span className="before-after__label before-after__label--before">
                    Trước
                  </span>
                </div>
                <div className="before-after__img before-after__after" style={{ backgroundImage: "url('/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/ba_item_2_after.webp')" }}>
                  <span className="before-after__label before-after__label--after">
                    Sau
                  </span>
                </div>
                <div className="before-after__divider">
                  <div className="before-after__handle">
                    <i className="icon fa-solid fa-chevron-right"></i>
                    <i className="icon fa-solid fa-chevron-right before-after__handle-left"></i>
                  </div>
                </div>
                <input type="range" className="before-after__range" min="0" max="100" defaultValue="50" aria-label="Kéo để so sánh trước và sau" />
              </div>
              <p className="before-after__caption">
                Vệ sinh nội thất chuyên sâu
              </p>
            </before-after>
          </reveal-on-scroll>
        </div>
      </section>
      <section className="section section-service-pricing overflow-hidden" style={{ "--section-padding": "0", "--section-margin": "64px 0 64px", "--section-padding-mb": "0", "--section-margin-mb": "32px 0 32px", "--pricing-section-bg": "transparent", backgroundColor: "var(--pricing-section-bg)" } as CSSProperties}>
        <div className="container">
          <div className="heading-bar ">
            <h2 className=" heading w-auto ">
              Bảng giá gói dịch vụ
            </h2>
          </div>
          <p className="pricing__subheading text-center text-neutral-300 max-w-[52rem] mx-auto -mt-2 mb-8">
            Chọn gói phù hợp với nhu cầu chăm sóc xe của bạn.
          </p>
          <div className="pricing-grid grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 items-stretch" style={{ "--pricing-cols": "4" } as CSSProperties}>
            <article className="pricing-card">
              <h3 className="pricing-card__name">
                Rửa tiêu chuẩn
              </h3>
              <div className="pricing-card__price">
                <span className="pricing-card__amount">
                  200.000đ
                </span>
              </div>
              <ul className="pricing-card__features">
                <li className="pricing-card__feature">
                  <i className="icon fa-solid fa-check"></i>
                  <span>
                    Rửa xe cao áp
                  </span>
                </li>
                <li className="pricing-card__feature">
                  <i className="icon fa-solid fa-check"></i>
                  <span>
                    Hút bụi nội thất
                  </span>
                </li>
                <li className="pricing-card__feature">
                  <i className="icon fa-solid fa-check"></i>
                  <span>
                    Lau khô, vệ sinh kính
                  </span>
                </li>
              </ul>
              <portal-opener className="pricing-card__cta-wrap">
                <button type="button" data-portal="#booking-portal" data-service="Rửa tiêu chuẩn" className="pricing-card__cta btn pricing-card__cta--ghost btn--large font-semibold w-full inline-flex items-center justify-center gap-2 active:scale-95 transition-all">
                  <i className="icon fa-regular fa-calendar"></i>
                  Đặt lịch gói này
                </button>
              </portal-opener>
            </article>
            <article className="pricing-card">
              <h3 className="pricing-card__name">
                Rửa cao cấp
              </h3>
              <div className="pricing-card__price">
                <span className="pricing-card__amount">
                  400.000đ
                </span>
              </div>
              <ul className="pricing-card__features">
                <li className="pricing-card__feature">
                  <i className="icon fa-solid fa-check"></i>
                  <span>
                    Rửa xe cao áp
                  </span>
                </li>
                <li className="pricing-card__feature">
                  <i className="icon fa-solid fa-check"></i>
                  <span>
                    Hút bụi nội thất
                  </span>
                </li>
                <li className="pricing-card__feature">
                  <i className="icon fa-solid fa-check"></i>
                  <span>
                    Vệ sinh chi tiết nội thất
                  </span>
                </li>
                <li className="pricing-card__feature">
                  <i className="icon fa-solid fa-check"></i>
                  <span>
                    Lau khô, dưỡng lốp
                  </span>
                </li>
              </ul>
              <portal-opener className="pricing-card__cta-wrap">
                <button type="button" data-portal="#booking-portal" data-service="Rửa cao cấp" className="pricing-card__cta btn pricing-card__cta--ghost btn--large font-semibold w-full inline-flex items-center justify-center gap-2 active:scale-95 transition-all">
                  <i className="icon fa-regular fa-calendar"></i>
                  Đặt lịch gói này
                </button>
              </portal-opener>
            </article>
            <article className="pricing-card pricing-card--featured">
              <span className="pricing-card__badge">
                Phổ biến nhất
              </span>
              <h3 className="pricing-card__name">
                Phủ Ceramic
              </h3>
              <div className="pricing-card__price">
                <span className="pricing-card__amount">
                  4.500.000đ
                </span>
              </div>
              <ul className="pricing-card__features">
                <li className="pricing-card__feature">
                  <i className="icon fa-solid fa-check"></i>
                  <span>
                    {"Rửa & làm sạch sâu"}
                  </span>
                </li>
                <li className="pricing-card__feature">
                  <i className="icon fa-solid fa-check"></i>
                  <span>
                    Hiệu chỉnh bề mặt sơn
                  </span>
                </li>
                <li className="pricing-card__feature">
                  <i className="icon fa-solid fa-check"></i>
                  <span>
                    Phủ Ceramic cao cấp
                  </span>
                </li>
                <li className="pricing-card__feature">
                  <i className="icon fa-solid fa-check"></i>
                  <span>
                    Bảo hành 2 năm
                  </span>
                </li>
              </ul>
              <portal-opener className="pricing-card__cta-wrap">
                <button type="button" data-portal="#booking-portal" data-service="Phủ Ceramic" className="pricing-card__cta btn btn--primary btn--large font-semibold w-full inline-flex items-center justify-center gap-2 active:scale-95 transition-all">
                  <i className="icon fa-regular fa-calendar"></i>
                  Đặt lịch gói này
                </button>
              </portal-opener>
            </article>
            <article className="pricing-card">
              <h3 className="pricing-card__name">
                Vệ sinh nội thất
              </h3>
              <div className="pricing-card__price">
                <span className="pricing-card__amount">
                  800.000đ
                </span>
              </div>
              <ul className="pricing-card__features">
                <li className="pricing-card__feature">
                  <i className="icon fa-solid fa-check"></i>
                  <span>
                    Hút bụi toàn bộ
                  </span>
                </li>
                <li className="pricing-card__feature">
                  <i className="icon fa-solid fa-check"></i>
                  <span>
                    Vệ sinh chi tiết nội thất
                  </span>
                </li>
                <li className="pricing-card__feature">
                  <i className="icon fa-solid fa-check"></i>
                  <span>
                    Diệt khuẩn, khử mùi
                  </span>
                </li>
                <li className="pricing-card__feature">
                  <i className="icon fa-solid fa-check"></i>
                  <span>
                    Dưỡng da, nhựa
                  </span>
                </li>
              </ul>
              <portal-opener className="pricing-card__cta-wrap">
                <button type="button" data-portal="#booking-portal" data-service="Vệ sinh nội thất" className="pricing-card__cta btn pricing-card__cta--ghost btn--large font-semibold w-full inline-flex items-center justify-center gap-2 active:scale-95 transition-all">
                  <i className="icon fa-regular fa-calendar"></i>
                  Đặt lịch gói này
                </button>
              </portal-opener>
            </article>
          </div>
          <div className="text-center mt-6">
            <a href="/bang-gia" className="pricing__compare-link inline-flex items-center gap-2 font-semibold">
              Xem bảng so sánh chi tiết
              <i className="icon fa-solid fa-chevron-right"></i>
            </a>
          </div>
        </div>
      </section>
      <style>{`
/* Section Product Tabs — Clean Tab UI */
.section-product-tabs .tab-header-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.2rem 2rem;
  margin-bottom: 3.2rem;
  flex-wrap: wrap;
}

/* Mobile: heading takes full width, tabs drop below */
@media (max-width: 767px) {
  .section-product-tabs .tab-header-bar {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
    width: 100%;
    /* overflow:hidden trước đây cắt mất đỉnh chữ heading (chữ hoa + dấu) vì line-box
       tràn nhẹ lên trên mép container. Tab-group đã tự cuộn ngang (overflow-x:auto +
       max-width:100%) nên không cần container clip → để visible. */
    overflow: visible;
  }
  .section-product-tabs .tab-group {
    display: flex !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    -webkit-overflow-scrolling: touch;
    max-width: 100%;
    width: 100%;
    border-radius: 9999px;
    justify-content: flex-start;
    scrollbar-width: none; /* Firefox */
  }
  .section-product-tabs .tab-group::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Edge */
  }
  .section-product-tabs .tab-pill {
    padding: 0.8rem 1.6rem;
    font-size: 1.3rem;
    flex-shrink: 0;
    white-space: nowrap !important;
  }
}

.section-product-tabs .heading {
  text-transform: uppercase;
  font-weight: 800;
}

.section-product-tabs .tab-group {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  flex-shrink: 0;
}

.section-product-tabs .tab-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.9rem 2rem;
  border-radius: 9999px;
  font-size: 1.4rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  border: 1px solid var(--color-neutral-100);
  background: #ffffff;
  color: var(--color-foreground);
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  list-style: none;
  user-select: none;
}

.section-product-tabs .tab-pill:hover {
  border-color: var(--color-button-primary);
}

.section-product-tabs .tab-pill.active {
  background: var(--color-button-primary);
  border-color: var(--color-button-primary);
  color: var(--color-button-primary-text);
  box-shadow: none;
}

.section-product-tabs .tab-view-all {
  text-align: center;
  margin-top: 2.4rem;
}

/* Mobile product gap */
@media (max-width: 767px) {
  .section-product-tabs .product-list {
    gap: 1.2rem !important;
  }
}
`}</style>
      <section className="section section-product-tabs product_tabs_1" style={{ "--section-padding": "0", "--section-margin": "64px 0 64px", "--section-padding-mb": "0", "--section-margin-mb": "32px 0 32px" } as CSSProperties}>
        <div className="container">
          <div className="section-card">
            <tabs-section data-type=".card-product--vertical">
              <div>
                <div className="tab-header-bar">
                  <div className="heading-bar text-left">
                    <h2 className=" heading w-auto mb-0">
                      Sản phẩm{" "}
                      <span>
                        theo từng dịch vụ chăm sóc
                      </span>
                    </h2>
                    <p className="heading-subtitle">
                      Chọn đúng sản phẩm cho nhu cầu ngoại thất, nội thất hay phụ kiện.
                    </p>
                  </div>
                  <ul className="tab-group heading-tabs">
                    <li aria-controls="product_tabs_1_tab_1" className="tab-pill tab-btn cursor-pointer heading-tab active ">
                      Chăm sóc ngoại thất
                    </li>
                    <li aria-controls="product_tabs_1_tab_2" className="tab-pill tab-btn cursor-pointer heading-tab ">
                      {"Nội thất & hương thơm"}
                    </li>
                    <li aria-controls="product_tabs_1_tab_3" className="tab-pill tab-btn cursor-pointer heading-tab ">
                      {"Phụ kiện & dụng cụ"}
                    </li>
                  </ul>
                </div>
                <div className="tab-content " id="product_tabs_1_tab_1" data-url="/cs-ngoai-that-bao-duong" data-content-url="/collections/cs-ngoai-that-bao-duong?view=data" data-limit="5">
                  <div className="tab-content-inner product-list grid grid-cols-2 lg:grid-cols-5 gap-4">
                    <div className="skeleton__product-grid__item bg-background border border-neutral-50 rounded relative z-10 m-0 h-full ">
                      <div className="skeleton__product-grid__item__image aspect-square bg-neutral-50 animate-pulse "></div>
                      <div className="skeleton__product-grid__item__body p-2 md:p-4 space-y-2">
                        <div className="skeleton__product-grid__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
                        <div className="skeleton__product-grid__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
                      </div>
                    </div>
                    <div className="skeleton__product-grid__item bg-background border border-neutral-50 rounded relative z-10 m-0 h-full ">
                      <div className="skeleton__product-grid__item__image aspect-square bg-neutral-50 animate-pulse "></div>
                      <div className="skeleton__product-grid__item__body p-2 md:p-4 space-y-2">
                        <div className="skeleton__product-grid__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
                        <div className="skeleton__product-grid__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
                      </div>
                    </div>
                    <div className="skeleton__product-grid__item bg-background border border-neutral-50 rounded relative z-10 m-0 h-full ">
                      <div className="skeleton__product-grid__item__image aspect-square bg-neutral-50 animate-pulse "></div>
                      <div className="skeleton__product-grid__item__body p-2 md:p-4 space-y-2">
                        <div className="skeleton__product-grid__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
                        <div className="skeleton__product-grid__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
                      </div>
                    </div>
                    <div className="skeleton__product-grid__item bg-background border border-neutral-50 rounded relative z-10 m-0 h-full ">
                      <div className="skeleton__product-grid__item__image aspect-square bg-neutral-50 animate-pulse "></div>
                      <div className="skeleton__product-grid__item__body p-2 md:p-4 space-y-2">
                        <div className="skeleton__product-grid__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
                        <div className="skeleton__product-grid__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
                      </div>
                    </div>
                    <div className="skeleton__product-grid__item bg-background border border-neutral-50 rounded relative z-10 m-0 h-full ">
                      <div className="skeleton__product-grid__item__image aspect-square bg-neutral-50 animate-pulse "></div>
                      <div className="skeleton__product-grid__item__body p-2 md:p-4 space-y-2">
                        <div className="skeleton__product-grid__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
                        <div className="skeleton__product-grid__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
                      </div>
                    </div>
                  </div>
                  <div className="tab-view-all">
                    <a href="/collections/cs-ngoai-that-bao-duong" className="btn btn--primary inline-flex items-center justify-center gap-2 font-semibold" title="Xem tất cả">
                      Xem tất cả
                      <i className="icon fa-solid fa-chevron-right"></i>
                    </a>
                  </div>
                </div>
                <div className="tab-content hidden" id="product_tabs_1_tab_2" data-url="/noi-that-huong-thom" data-content-url="/collections/noi-that-huong-thom?view=data" data-limit="5">
                  <div className="tab-content-inner product-list grid grid-cols-2 lg:grid-cols-5 gap-4">
                    <div className="skeleton__product-grid__item bg-background border border-neutral-50 rounded relative z-10 m-0 h-full ">
                      <div className="skeleton__product-grid__item__image aspect-square bg-neutral-50 animate-pulse "></div>
                      <div className="skeleton__product-grid__item__body p-2 md:p-4 space-y-2">
                        <div className="skeleton__product-grid__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
                        <div className="skeleton__product-grid__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
                      </div>
                    </div>
                    <div className="skeleton__product-grid__item bg-background border border-neutral-50 rounded relative z-10 m-0 h-full ">
                      <div className="skeleton__product-grid__item__image aspect-square bg-neutral-50 animate-pulse "></div>
                      <div className="skeleton__product-grid__item__body p-2 md:p-4 space-y-2">
                        <div className="skeleton__product-grid__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
                        <div className="skeleton__product-grid__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
                      </div>
                    </div>
                    <div className="skeleton__product-grid__item bg-background border border-neutral-50 rounded relative z-10 m-0 h-full ">
                      <div className="skeleton__product-grid__item__image aspect-square bg-neutral-50 animate-pulse "></div>
                      <div className="skeleton__product-grid__item__body p-2 md:p-4 space-y-2">
                        <div className="skeleton__product-grid__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
                        <div className="skeleton__product-grid__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
                      </div>
                    </div>
                    <div className="skeleton__product-grid__item bg-background border border-neutral-50 rounded relative z-10 m-0 h-full ">
                      <div className="skeleton__product-grid__item__image aspect-square bg-neutral-50 animate-pulse "></div>
                      <div className="skeleton__product-grid__item__body p-2 md:p-4 space-y-2">
                        <div className="skeleton__product-grid__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
                        <div className="skeleton__product-grid__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
                      </div>
                    </div>
                    <div className="skeleton__product-grid__item bg-background border border-neutral-50 rounded relative z-10 m-0 h-full ">
                      <div className="skeleton__product-grid__item__image aspect-square bg-neutral-50 animate-pulse "></div>
                      <div className="skeleton__product-grid__item__body p-2 md:p-4 space-y-2">
                        <div className="skeleton__product-grid__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
                        <div className="skeleton__product-grid__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
                      </div>
                    </div>
                  </div>
                  <div className="tab-view-all">
                    <a href="/collections/noi-that-huong-thom" className="btn btn--primary inline-flex items-center justify-center gap-2 font-semibold" title="Xem tất cả">
                      Xem tất cả
                      <i className="icon fa-solid fa-chevron-right"></i>
                    </a>
                  </div>
                </div>
                <div className="tab-content hidden" id="product_tabs_1_tab_3" data-url="/phu-kien-dung-cu-ngoai-that" data-content-url="/collections/phu-kien-dung-cu-ngoai-that?view=data" data-limit="5">
                  <div className="tab-content-inner product-list grid grid-cols-2 lg:grid-cols-5 gap-4">
                    <div className="skeleton__product-grid__item bg-background border border-neutral-50 rounded relative z-10 m-0 h-full ">
                      <div className="skeleton__product-grid__item__image aspect-square bg-neutral-50 animate-pulse "></div>
                      <div className="skeleton__product-grid__item__body p-2 md:p-4 space-y-2">
                        <div className="skeleton__product-grid__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
                        <div className="skeleton__product-grid__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
                      </div>
                    </div>
                    <div className="skeleton__product-grid__item bg-background border border-neutral-50 rounded relative z-10 m-0 h-full ">
                      <div className="skeleton__product-grid__item__image aspect-square bg-neutral-50 animate-pulse "></div>
                      <div className="skeleton__product-grid__item__body p-2 md:p-4 space-y-2">
                        <div className="skeleton__product-grid__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
                        <div className="skeleton__product-grid__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
                      </div>
                    </div>
                    <div className="skeleton__product-grid__item bg-background border border-neutral-50 rounded relative z-10 m-0 h-full ">
                      <div className="skeleton__product-grid__item__image aspect-square bg-neutral-50 animate-pulse "></div>
                      <div className="skeleton__product-grid__item__body p-2 md:p-4 space-y-2">
                        <div className="skeleton__product-grid__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
                        <div className="skeleton__product-grid__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
                      </div>
                    </div>
                    <div className="skeleton__product-grid__item bg-background border border-neutral-50 rounded relative z-10 m-0 h-full ">
                      <div className="skeleton__product-grid__item__image aspect-square bg-neutral-50 animate-pulse "></div>
                      <div className="skeleton__product-grid__item__body p-2 md:p-4 space-y-2">
                        <div className="skeleton__product-grid__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
                        <div className="skeleton__product-grid__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
                      </div>
                    </div>
                    <div className="skeleton__product-grid__item bg-background border border-neutral-50 rounded relative z-10 m-0 h-full ">
                      <div className="skeleton__product-grid__item__image aspect-square bg-neutral-50 animate-pulse "></div>
                      <div className="skeleton__product-grid__item__body p-2 md:p-4 space-y-2">
                        <div className="skeleton__product-grid__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
                        <div className="skeleton__product-grid__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
                      </div>
                    </div>
                  </div>
                  <div className="tab-view-all">
                    <a href="/collections/phu-kien-dung-cu-ngoai-that" className="btn btn--primary inline-flex items-center justify-center gap-2 font-semibold" title="Xem tất cả">
                      Xem tất cả
                      <i className="icon fa-solid fa-chevron-right"></i>
                    </a>
                  </div>
                </div>
              </div>
            </tabs-section>
          </div>
        </div>
      </section>
      <section className="section section-products-slider product_slider_1" style={{ "--section-padding": "0", "--section-margin": "64px 0 64px", "--section-padding-mb": "0", "--section-margin-mb": "0px 0 32px" } as CSSProperties}>
        <div className="container ">
          <div className="section-card">
            <div className="mb-[3.2rem]">
              <div className="heading-bar text-left">
                <h2 className=" heading w-auto ">
                  <a className="link" href="/san-pham-noi-bat" title="Sản phẩm <span>bán chạy</span>">
                    Sản phẩm{" "}
                    <span>
                      bán chạy
                    </span>
                  </a>
                </h2>
                <p className="heading-subtitle">
                  Được khách hàng lựa chọn nhiều nhất trong tháng.
                </p>
              </div>
            </div>
            <carousel-slider>
              <div className="embla">
                <div className="embla__viewport">
                  <div className=" embla__container product-list h-inherit [&>div]:pl-6 [&>div]:w-[61.3%] md:[&>div]:w-[27%] xl:[&>div]:w-1/5 [&>div]:flex_0 [&>div]:shrink-0 ">
                    <div className="embla__slide ">
                      <ProductCard p={product("dem-hoi-ghe-sau-xe-7-cho")} />
                    </div>
                    <div className="embla__slide ">
                      <ProductCard p={product("michelin-m2566-bom-lop")} />
                    </div>
                    <div className="embla__slide ">
                      <ProductCard p={product("70mai-t05-cam-bien-ap-suat-lop")} />
                    </div>
                    <div className="embla__slide ">
                      <ProductCard p={product("lot-ghe-hat-go-4-mua")} />
                    </div>
                    <div className="embla__slide ">
                      <ProductCard p={product("bo-goi-tua-dau-lung-boc-da")} />
                    </div>
                    <div className="embla__slide ">
                      <ProductCard p={product("sparco-goi-tua-dau")} />
                    </div>
                    <div className="embla__slide ">
                      <ProductCard p={product("thung-dung-do-gap-gon-oto")} />
                    </div>
                    <div className="embla__slide ">
                      <ProductCard p={product("luoi-quay-chong-chuot-oto")} />
                    </div>
                  </div>
                </div>
                <div className="embla__buttons">
                  <button className="embla__button embla__button--prev dnone md:flex" type="button" onClick={(e) => e.stopPropagation()}>
                    <i className="icon fa-solid fa-chevron-left"></i>
                  </button>
                  {" "}
                  <button className="embla__button embla__button--next dnone md:flex" type="button" onClick={(e) => e.stopPropagation()}>
                    <i className="icon fa-solid fa-chevron-right"></i>
                  </button>
                </div>
              </div>
            </carousel-slider>
            <div className="text-center mt-4 block">
              <a href="/san-pham-noi-bat" className="btn btn--primary w-full lg:w-auto lg:min-w-[320px] inline-flex items-center justify-center gap-2 py-3 mt-6 text-base font-semibold md:mt-6" title="Xem tất cả">
                Xem tất cả
                <i className="icon fa-solid fa-chevron-right"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-banner-image" style={{ "--section-padding": "0", "--section-margin": "0 0 0", "--section-padding-mb": "0", "--section-margin-mb": "0 0 0" } as CSSProperties}>
        <div className="position-relative">
          <div className="text-center relative ">
            <a className="position-relative block w-full" href="/collections/all" title="banner ngang">
              <picture>
                <source media="(max-width: 767px)" srcSet="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/banner_image_mb.webp" width={480} height={320} />
                <source media="(min-width: 768px)" srcSet="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/banner_image.webp" width={1920} height={640} />
                <img className="img-fluid mx-auto w-full" src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/banner_image.webp" alt="banner ngang" width={1920} height={640} loading="lazy" />
              </picture>
            </a>
          </div>
        </div>
      </section>
      <section className="section section-video-review svr--portrait" style={{ "--section-padding": "0", "--section-margin": "64px 0 64px", "--section-padding-mb": "0", "--section-margin-mb": "24px 0 24px" } as CSSProperties}>
        <div className="container">
          <div className="section-card">
            <div className="flex items-center gap-3 flex-wrap justify-between mb-6">
              <div className="heading-bar ">
                <h2 className=" heading w-auto mb-0">
                  Video chăm sóc xe
                </h2>
                <p className="heading-subtitle">
                  Xem quy trình thực tế trước khi đặt lịch, minh bạch từng bước.
                </p>
              </div>
              <div className="social-media flex gap-2">
                <div className="social-media__image relative z-[1]">
                  <i className="fa-brands fa-tiktok object-cover rounded-full aspect-square" style={{ fontSize: "32px" }} aria-label="EGA AutoCare Tiktok" role="img"></i>
                </div>
                <div className="flex flex-col gap-1 relative z-[1] items-start">
                  <div className="social-media__title font-semibold text-h6">
                    EGA AutoCare Tiktok
                  </div>
                  <a href="https://seller-vn.tiktok.com/account/register?channel=mrweb_TSP" title="Kết nối với chúng tôi" target="_blank" className="text-xs text-gray-500 hover:text-black underline">
                    Kết nối với chúng tôi
                  </a>
                </div>
              </div>
            </div>
            <div className="video-list text-foreground">
              <video-review>
                <carousel-slider>
                  <div className="embla relative">
                    <div className="embla__viewport">
                      <div className="embla__container -ml-4">
                        <div className="embla__slide max-w-full grow-0 shrink-0 w-[130px] md:w-[160px] lg:w-1/5 pl-4 link group">
                          <div className="review-video__item relative cursor-pointer" data-video-url="https://www.youtube.com/shorts/smEiCmax10U" data-index="0">
                            <div className="relative rounded-xl overflow-hidden svr-thumb">
                              <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/section_video_img_1.webp" className="w-full" loading="lazy" title="Xe như mới sau detailing" alt="Xe như mới sau detailing" width={251} height={447} />
                              {" "}
                              <div className="video-icon absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 z-10">
                                <span className="ega-video-play">
                                  <i className="icon fa-solid fa-play"></i>
                                </span>
                              </div>
                              {" "}
                              {" "}
                              <a className="review-video__pill" href="/collections/all" title="Xe như mới sau detailing" onClick={(e) => e.stopPropagation()}>
                                {" "}
                                <span>
                                  Xe như mới sau detailing
                                </span>
                                {" "}
                                <span className="pill-arrow">
                                  {" "}
                                  <i className="icon fa-solid fa-chevron-right"></i>
                                </span>
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="embla__slide max-w-full grow-0 shrink-0 w-[130px] md:w-[160px] lg:w-1/5 pl-4 link group">
                          <div className="review-video__item relative cursor-pointer" data-video-url="https://www.youtube.com/watch?v=6PapBiQtIEU" data-index="1">
                            <div className="relative rounded-xl overflow-hidden svr-thumb">
                              <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/section_video_img_2.webp" className="w-full" loading="lazy" title="Quy trình phủ ceramic chuẩn" alt="Quy trình phủ ceramic chuẩn" width={251} height={447} />
                              {" "}
                              <div className="video-icon absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 z-10">
                                <span className="ega-video-play">
                                  <i className="icon fa-solid fa-play"></i>
                                </span>
                              </div>
                              {" "}
                              {" "}
                              <a className="review-video__pill" href="/collections/all" title="Quy trình phủ ceramic chuẩn" onClick={(e) => e.stopPropagation()}>
                                {" "}
                                <span>
                                  Quy trình phủ ceramic chuẩn
                                </span>
                                {" "}
                                <span className="pill-arrow">
                                  {" "}
                                  <i className="icon fa-solid fa-chevron-right"></i>
                                </span>
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="embla__slide max-w-full grow-0 shrink-0 w-[130px] md:w-[160px] lg:w-1/5 pl-4 link group">
                          <div className="review-video__item relative cursor-pointer" data-video-url="https://www.youtube.com/watch?v=hwIm1xguJZE" data-index="2">
                            <div className="relative rounded-xl overflow-hidden svr-thumb">
                              <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/section_video_img_3.webp" className="w-full" loading="lazy" title="Chọn gói chăm xe thế nào?" alt="Chọn gói chăm xe thế nào?" width={251} height={447} />
                              {" "}
                              <div className="video-icon absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 z-10">
                                <span className="ega-video-play">
                                  <i className="icon fa-solid fa-play"></i>
                                </span>
                              </div>
                              {" "}
                              {" "}
                              <a className="review-video__pill" href="/collections/all" title="Chọn gói chăm xe thế nào?" onClick={(e) => e.stopPropagation()}>
                                {" "}
                                <span>
                                  Chọn gói chăm xe thế nào?
                                </span>
                                {" "}
                                <span className="pill-arrow">
                                  {" "}
                                  <i className="icon fa-solid fa-chevron-right"></i>
                                </span>
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="embla__slide max-w-full grow-0 shrink-0 w-[130px] md:w-[160px] lg:w-1/5 pl-4 link group">
                          <div className="review-video__item relative cursor-pointer" data-video-url="https://www.youtube.com/watch?v=JDeHKBv8Cyg" data-index="3">
                            <div className="relative rounded-xl overflow-hidden svr-thumb">
                              <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/section_video_img_4.webp" className="w-full" loading="lazy" title="Nâng tầm xế yêu với detailing" alt="Nâng tầm xế yêu với detailing" width={251} height={447} />
                              {" "}
                              <div className="video-icon absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 z-10">
                                <span className="ega-video-play">
                                  <i className="icon fa-solid fa-play"></i>
                                </span>
                              </div>
                              {" "}
                              {" "}
                              <a className="review-video__pill" href="/collections/all" title="Nâng tầm xế yêu với detailing" onClick={(e) => e.stopPropagation()}>
                                {" "}
                                <span>
                                  Nâng tầm xế yêu với detailing
                                </span>
                                {" "}
                                <span className="pill-arrow">
                                  {" "}
                                  <i className="icon fa-solid fa-chevron-right"></i>
                                </span>
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="embla__slide max-w-full grow-0 shrink-0 w-[130px] md:w-[160px] lg:w-1/5 pl-4 link group">
                          <div className="review-video__item relative cursor-pointer" data-video-url="https://www.youtube.com/watch?v=Z0OWK6H5Z-E" data-index="4">
                            <div className="relative rounded-xl overflow-hidden svr-thumb">
                              <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/section_video_img_5.webp" className="w-full" loading="lazy" title="Xu hướng chăm sóc xe 2025" alt="Xu hướng chăm sóc xe 2025" width={251} height={447} />
                              {" "}
                              <div className="video-icon absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 z-10">
                                <span className="ega-video-play">
                                  <i className="icon fa-solid fa-play"></i>
                                </span>
                              </div>
                              {" "}
                              {" "}
                              <a className="review-video__pill" href="/collections/all" title="Xu hướng chăm sóc xe 2025" onClick={(e) => e.stopPropagation()}>
                                {" "}
                                <span>
                                  Xu hướng chăm sóc xe 2025
                                </span>
                                {" "}
                                <span className="pill-arrow">
                                  {" "}
                                  <i className="icon fa-solid fa-chevron-right"></i>
                                </span>
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="embla__slide max-w-full grow-0 shrink-0 w-[130px] md:w-[160px] lg:w-1/5 pl-4 link group">
                          <div className="review-video__item relative cursor-pointer" data-video-url="https://www.youtube.com/watch?v=6vK3btrX8Nw" data-index="5">
                            <div className="relative rounded-xl overflow-hidden svr-thumb">
                              <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/section_video_img_6.webp" className="w-full" loading="lazy" title="Dung dịch chăm xe chuyên dụng" alt="Dung dịch chăm xe chuyên dụng" width={251} height={447} />
                              {" "}
                              <div className="video-icon absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 z-10">
                                <span className="ega-video-play">
                                  <i className="icon fa-solid fa-play"></i>
                                </span>
                              </div>
                              {" "}
                              {" "}
                              <a className="review-video__pill" href="/collections/all" title="Dung dịch chăm xe chuyên dụng" onClick={(e) => e.stopPropagation()}>
                                {" "}
                                <span>
                                  Dung dịch chăm xe chuyên dụng
                                </span>
                                {" "}
                                <span className="pill-arrow">
                                  {" "}
                                  <i className="icon fa-solid fa-chevron-right"></i>
                                </span>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="embla__buttons">
                      <button className="embla__button embla__button--prev" type="button">
                        <i className="icon fa-solid fa-chevron-left"></i>
                      </button>
                      {" "}
                      <button className="embla__button embla__button--next" type="button">
                        <i className="icon fa-solid fa-chevron-right"></i>
                      </button>
                    </div>
                  </div>
                </carousel-slider>
              </video-review>
            </div>
          </div>
        </div>
      </section>
      <section className="section-hot-spots section" style={{ "--section-padding": "0", "--section-margin": "64px 0 64px", "--section-padding-mb": "0", "--section-margin-mb": "64px 0 64px" } as CSSProperties}>
        <div className="container">
          <div className="flex flex-col lg:grid grid-cols-[7fr_5fr] gap-6 md:gap-12 items-center">
            <hot-spots data-design-mode="true" className="relative">
              <div className="relative ">
                <div className="row-span-full col-span-full">
                  <picture>
                    <source media="(max-width: 600px)" srcSet="/sites/autocare/mrweb.dktcdn.net/thumb/grande/100/703/182/themes/1157091/assets/hot-spots-content-banner.webp" />
                    <img className="object-cover w-full rounded-md " loading="lazy" src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/hot-spots-content-banner.webp" alt="hot-spots-banner" width={742} height={557} />
                  </picture>
                </div>
                <details className="hot-spot-item group/detail left-[var(--posx-des)] top-[var(--posy-des)] absolute inline-block" style={{ "--posx-des": "8.78%", "--posy-des": "65.56%", "--posx-mb": "8.78%", "--posy-mb": "65.56%" } as CSSProperties}>
                  <summary className="hot-spot-summary flex items-center justify-center cursor-pointer relative group-open/detail:z-[10000] ">
                    <span className="relative flex h-5 w-5 justify-center items-center">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                      <span className="relative inline-flex justify-center items-center rounded-full h-5 w-5 bg-white">
                        <i className="icon fa-solid fa-plus group-open/detail:rotate-45 transition-transform"></i>
                      </span>
                    </span>
                  </summary>
                  <div className="hot-spot-content fixed group-open/detail:z-[999] left-0 bottom-0 md:absolute md:left-2 w-full md:w-[270px]">
                    <div data-close-spot="" className="hot-spot-overlay block md:dnone w-full h-full fixed top-0 left-0 z-0 bg-black opacity-50"></div>
                    <div className="hot-spot-content__inner relative z-[1] md:p-0 p-2 shadow">
                      <div className=" m-2 flex md:hidden items-center justify-center w-6 h-6 bg-white rounded-full hot-spot-close" data-close-spot="">
                        <i className="icon fa-solid fa-xmark"></i>
                      </div>
                      <div className="bg-white rounded-sm p-2 min-h-[60px] flex items-center flex-wrap">
                        Bề mặt sáng bóng — lớp phủ bảo vệ nâng niu từng centimet sơn xe.
                      </div>
                    </div>
                  </div>
                </details>
                <details className="hot-spot-item group/detail left-[var(--posx-des)] top-[var(--posy-des)] absolute inline-block" style={{ "--posx-des": "77.51%", "--posy-des": "44.48%", "--posx-mb": "77.51%", "--posy-mb": "44.48%" } as CSSProperties}>
                  <summary className="hot-spot-summary flex items-center justify-center cursor-pointer relative group-open/detail:z-[10000] ">
                    <span className="relative flex h-5 w-5 justify-center items-center">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                      <span className="relative inline-flex justify-center items-center rounded-full h-5 w-5 bg-white">
                        <i className="icon fa-solid fa-plus group-open/detail:rotate-45 transition-transform"></i>
                      </span>
                    </span>
                  </summary>
                  <div className="hot-spot-content fixed group-open/detail:z-[999] left-0 bottom-0 md:absolute md:left-2 w-full md:w-[270px]">
                    <div data-close-spot="" className="hot-spot-overlay block md:dnone w-full h-full fixed top-0 left-0 z-0 bg-black opacity-50"></div>
                    <div className="hot-spot-content__inner relative z-[1] md:p-0 p-2 shadow">
                      <div className=" m-2 flex md:hidden items-center justify-center w-6 h-6 bg-white rounded-full hot-spot-close" data-close-spot="">
                        <i className="icon fa-solid fa-xmark"></i>
                      </div>
                      <div className="bg-white rounded-sm p-2 min-h-[60px] flex items-center flex-wrap">
                        Lớp phủ ceramic bền bỉ, giữ độ bóng qua nắng mưa.
                      </div>
                    </div>
                  </div>
                </details>
                <details className="hot-spot-item group/detail left-[var(--posx-des)] top-[var(--posy-des)] absolute inline-block" style={{ "--posx-des": "81.33%", "--posy-des": "69.17%", "--posx-mb": "81.33%", "--posy-mb": "69.17%" } as CSSProperties}>
                  <summary className="hot-spot-summary flex items-center justify-center cursor-pointer relative group-open/detail:z-[10000] ">
                    <span className="relative flex h-5 w-5 justify-center items-center">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                      <span className="relative inline-flex justify-center items-center rounded-full h-5 w-5 bg-white">
                        <i className="icon fa-solid fa-plus group-open/detail:rotate-45 transition-transform"></i>
                      </span>
                    </span>
                  </summary>
                  <div className="hot-spot-content fixed group-open/detail:z-[999] left-0 bottom-0 md:absolute md:left-2 w-full md:w-[270px]">
                    <div data-close-spot="" className="hot-spot-overlay block md:dnone w-full h-full fixed top-0 left-0 z-0 bg-black opacity-50"></div>
                    <div className="hot-spot-content__inner relative z-[1] md:p-0 p-2 shadow">
                      <div className=" m-2 flex md:hidden items-center justify-center w-6 h-6 bg-white rounded-full hot-spot-close" data-close-spot="">
                        <i className="icon fa-solid fa-xmark"></i>
                      </div>
                      <div className="bg-white rounded-sm p-2 min-h-[60px] flex items-center flex-wrap">
                        Nội thất sạch thơm, biến khoang lái thành không gian dễ chịu của riêng bạn.
                      </div>
                    </div>
                  </div>
                </details>
              </div>
            </hot-spots>
            <div className="space-y-3">
              <h2 className="heading mb-6">
                Chăm chút{" "}
                <span>
                  từng chi tiết xe
                </span>
              </h2>
              <div className="hot-spots-content-text prose text-base w-full max-w-full content ">
                Chiếc xe không chỉ là phương tiện — đó là người bạn đồng hành trên mọi cung đường. EGA AutoCare sinh ra để giữ xe bạn luôn như mới, từ lớp sơn bóng đến khoang nội thất sạch thơm. Chúng tôi không chỉ bán sản phẩm chăm xe. Chúng tôi gói ghém sự an tâm vào mỗi hành trình bạn cầm lái.
                <ul className="featured-product__list">
                  <li>
                    Dung dịch chuyên dụng — làm sạch sâu mà vẫn nâng niu bề mặt xe.
                  </li>
                  <li>
                    Lớp phủ bảo vệ sơn, giữ độ bóng bền lâu qua nắng mưa.
                  </li>
                  <li>
                    Chăm sóc nội thất, để mỗi lần lên xe là một lần dễ chịu.
                  </li>
                  <li>
                    Hiệu quả rõ rệt, đáng đồng tiền qua từng lần sử dụng.
                  </li>
                </ul>
              </div>
              <a className="btn btn--primary w-full lg:w-auto lg:min-w-[320px] inline-flex items-center justify-center gap-2 py-3 mt-6 text-base font-semibold rounded-full md:mt-6" href="/collections/all" title="Khám phá bộ sưu tập">
                Khám phá bộ sưu tập
                <i className="icon fa-solid fa-chevron-right"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-blogs" style={{ "--section-padding": "0", "--section-margin": "64px 0 64px", "--section-padding-mb": "0", "--section-margin-mb": "32px 0 32px" } as CSSProperties}>
        <div className="container">
          <div className="section-card">
            <div className="section-blogs__header flex items-center justify-between gap-4 mb-4">
              <div className="heading-bar text-left">
                <h2 className=" heading w-auto ">
                  Cẩm nang{" "}
                  <span>
                    chăm sóc xe
                  </span>
                </h2>
                <p className="heading-subtitle">
                  Kiến thức chăm xe từ đội ngũ kỹ thuật, cập nhật mỗi tuần.
                </p>
              </div>
              <a href="/tin-tuc" title="Xem tất cả" className="section-blogs__view-all inline-flex items-center gap-1 font-semibold shrink-0">
                Xem tất cả
                <i className="icon fa-solid fa-chevron-right"></i>
              </a>
            </div>
            <div data-url="/tin-tuc">
              <carousel-slider className="section-blogs__carousel block mt-2">
                <div className="embla">
                  <div className="embla__viewport">
                    <div className="embla__container section-blogs__track">
                      <div className="embla__slide section-blogs__slide">
                        <ArticleCard a={article("uu-dai-thang-9-giam-20-phu-ceramic")} />
                      </div>
                      <div className="embla__slide section-blogs__slide">
                        <ArticleCard a={article("tang-ve-sinh-noi-that-khi-dat-goi-rua-xe-dinh-ky")} />
                      </div>
                      <div className="embla__slide section-blogs__slide">
                        <ArticleCard a={article("phu-ceramic-la-gi-co-dang-dau-tu")} />
                      </div>
                      <div className="embla__slide section-blogs__slide">
                        <ArticleCard a={article("danh-bong-son-xe-khi-nao-can")} />
                      </div>
                      <div className="embla__slide section-blogs__slide">
                        <ArticleCard a={article("dan-phim-cach-nhiet-chon-loai-nao")} />
                      </div>
                      <div className="embla__slide section-blogs__slide">
                        <ArticleCard a={article("detailing-noi-that-chuyen-sau")} />
                      </div>
                    </div>
                  </div>
                  <div className="embla__buttons dnone md:block">
                    <button className="embla__button embla__button--prev" type="button" aria-label="Bài trước">
                      <i className="icon fa-solid fa-chevron-left"></i>
                    </button>
                    {" "}
                    <button className="embla__button embla__button--next" type="button" aria-label="Bài sau">
                      <i className="icon fa-solid fa-chevron-right"></i>
                    </button>
                  </div>
                </div>
              </carousel-slider>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-polices-v2 overflow-hidden" style={{ "--section-padding": "0", "--section-margin": "64px 0 0px", "--section-padding-mb": "0", "--section-margin-mb": "24px 0 0px", "--policies-section-bg": "#12161c", "--policies-card-bg": "#12161c", "--policies-title-color": "#ffffff", "--policies-desc-color": "#C9CED3", "--policies-border-color": "#262b33", backgroundColor: "var(--policies-section-bg)" } as CSSProperties}>
        <div className="container">
          <div className="policies-inner has-border-bottom">
            <div className="policies-grid grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              <div className="policy-card flex items-center gap-3 md:gap-4 rounded-2xl p-4 md:p-5">
                <div className="policy-card__icon shrink-0">
                  <i className="fa-solid fa-truck-fast policy-icon-img" style={{ fontSize: "36px" }} aria-label="Bảo hành dài hạn" role="img"></i>
                </div>
                <div className="policy-card__content min-w-0">
                  <p className="policy-card__title font-bold mb-1">
                    Bảo hành dài hạn
                  </p>
                  <p className="policy-card__desc text-sm leading-relaxed">
                    Dịch vụ bảo hành tới 24 tháng
                  </p>
                </div>
              </div>
              <div className="policy-card flex items-center gap-3 md:gap-4 rounded-2xl p-4 md:p-5">
                <div className="policy-card__icon shrink-0">
                  <i className="fa-solid fa-arrows-rotate policy-icon-img" style={{ fontSize: "36px" }} aria-label="Sản phẩm chính hãng" role="img"></i>
                </div>
                <div className="policy-card__content min-w-0">
                  <p className="policy-card__title font-bold mb-1">
                    Sản phẩm chính hãng
                  </p>
                  <p className="policy-card__desc text-sm leading-relaxed">
                    100% nhập khẩu, hoá đơn đầy đủ
                  </p>
                </div>
              </div>
              <div className="policy-card flex items-center gap-3 md:gap-4 rounded-2xl p-4 md:p-5">
                <div className="policy-card__icon shrink-0">
                  <i className="fa-solid fa-headset policy-icon-img" style={{ fontSize: "36px" }} aria-label="Thi công tận nơi" role="img"></i>
                </div>
                <div className="policy-card__content min-w-0">
                  <p className="policy-card__title font-bold mb-1">
                    Thi công tận nơi
                  </p>
                  <p className="policy-card__desc text-sm leading-relaxed">
                    {"Freeship nội thành HCM & HN"}
                  </p>
                </div>
              </div>
              <div className="policy-card flex items-center gap-3 md:gap-4 rounded-2xl p-4 md:p-5">
                <div className="policy-card__icon shrink-0">
                  <i className="fa-solid fa-tag policy-icon-img" style={{ fontSize: "36px" }} aria-label="Hỗ trợ 24/7" role="img"></i>
                </div>
                <div className="policy-card__content min-w-0">
                  <p className="policy-card__title font-bold mb-1">
                    Hỗ trợ 24/7
                  </p>
                  <p className="policy-card__desc text-sm leading-relaxed">
                    Tư vấn kỹ thuật miễn phí
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

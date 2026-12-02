import type { CSSProperties } from "react";
import { Breadcrumbs } from "@/components/sites/autocare/sections/Breadcrumbs";
import { PromoCoupons } from "./PromoCoupons";
import { NearestStore } from "./NearestStore";
import { PolicyBlock } from "./PolicyBlock";
import { PolicyDrawer } from "./PolicyDrawer";
import { SocialMedia } from "./SocialMedia";
import { FlashCountdown } from "./FlashCountdown";
import { ProductTabs } from "./ProductTabs";
import { ServiceTabs } from "./ServiceTabs";
import { RelatedProducts } from "./RelatedProducts";
import { ServiceSections } from "./ServiceSections";
import { VideoReview } from "./VideoReview";
import { collections, handleize, product } from "@/lib/catalog";
import { productsContent } from "@/content/products";

const BTN_VARS = { "--color-button-primary": "var(--color-addtocart-bg)", "--color-button-primary-text": "var(--color-addtocart)" } as CSSProperties;
const scale = { "--image-scale": "1" } as CSSProperties;
const thumb = (src: string, size: string) => src.replace("/sites/autocare/mrweb.dktcdn.net/", `/sites/autocare/mrweb.dktcdn.net/thumb/${size}/`);

const Dots = () => (
  <span className="loading-icon gap-1 hidden items-center justify-center">
    <span className="w-1.5 h-1.5 bg-[currentColor] rounded-full animate-pulse"></span>{" "}
    <span className="w-1.5 h-1.5 bg-[currentColor] rounded-full animate-pulse"></span>{" "}
    <span className="w-1.5 h-1.5 bg-[currentColor] rounded-full animate-pulse"></span>
  </span>
);

// The gallery's arrows carry no click guard, unlike SliderButtons.
const SLIDER_BUTTONS = (
  <div className="embla__buttons">
    <button className="embla__button embla__button--prev" type="button"><i className="icon fa-solid fa-chevron-left"></i></button>{" "}
    <button className="embla__button embla__button--next" type="button"><i className="icon fa-solid fa-chevron-right"></i></button>
  </div>
);

export function ProductPage({ slug, service = false }: { slug: string; service?: boolean }) {
  const p = product(slug);
  const d = p.detail;
  if (!d) throw new Error(`no detail for ${slug}`);
  const Content = productsContent[slug];
  const template = service ? "product.service" : "product";
  const href = `/${p.slug}`;
  const crumbCollection = d.crumb && collections.find((c) => `/${c.handle}` === d.crumb?.href);
  const price = Number(p.price?.replace(/\D/g, "") ?? 0);
  return (
    <>
      <div itemScope itemType="http://schema.org/Product">
        <meta itemProp="url" content={href} />
        <meta itemProp="image" content={d.gallery[0]} />
        <meta itemProp="shop-currency" content="VND" />
      </div>
      <Breadcrumbs items={[...(d.crumb ? [{ ...d.crumb, changeUrl: true }] : []), { label: p.title }]} />
      <div className="main-product pb-5 bg-background">
        <div className="container bg-background lg:bg-transparent">
          <div className="w-full">
            <product-form id={`main-product-${p.id}`}>
              <div className="product-detail mx-auto lg:items-start lg:gap-x-[4rem] gap-4 gap-x-6 grid grid-cols-1 auto-rows-min lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] relative ">
                <div className="product-gallery-wrapper bg-background min-h-0 min-w-0 lg:min-h-[400px] relative lg:rounded-lg lg:sticky lg:top-[var(--header-offset)] transition-all duration-200 ease-in-out " style={{ height: "fit-content" }}>
                  <div className="">
                    <div className="product-gallery md:px-3 pt-3 md:pt-6 layout-left" style={{ "--aspect-ratio": "1/1" } as CSSProperties}>
                      <media-gallery data-layout="left" data-vertical="true">
                        <div className="gallery-container relative flex items-start gap-6">
                          <div id="GalleryMain-product-1" className="embla gallery-main relative mx-auto aspect-custom w-full order-2 flex-1">
                            <div className="card-product__badges absolute top-2 left-2 z-10 flex items-center gap-2"></div>
                            <div className="embla__viewport">
                              <div className="embla__container gap-2 ">
                                {d.gallery.map((src, i) => (
                                  <div key={src} className="embla__slide w-full grow-0 shrink-0 flex items-center justify-center relative swiper-spotlight cursor-zoom-in" data-src={src} data-href={src}>
                                    <img className="object-contain aspect-custom rounded-lg scale-[var(--image-scale)] gallery-main-img" src={thumb(src, "1024x1024")} alt={p.title} style={scale} loading={i ? "lazy" : "eager"} fetchPriority={i ? undefined : "high"} />
                                  </div>
                                ))}
                              </div>
                            </div>
                            {d.gallery.length > 1 && SLIDER_BUTTONS}
                          </div>
                          {d.gallery.length > 1 && (
                            <div id="GalleryThumbnails-product-1" className="embla-thumbs overflow-hidden text-center tec gallery-thumbnails transition-opacity duration-200 ease-out order-1 w-16 flex-shrink-0">
                              <div className="embla__viewport h-full">
                                <div className="embla__container gap-3 flex-col h-full">
                                  {d.gallery.map((src, i) => (
                                    <div key={src} className={`embla__slide aspect-custom ${i ? "" : "embla-thumbs__slide--selected"} cursor-pointer grow-0 shrink-0 w-[6.1rem] md:w-full`}>
                                      <div className=" flex items-center justify-center w-full h-full ">
                                        <img className="object-cover w-full h-full aspect-custom " src={thumb(src, "medium")} width={64} height={64} loading="eager" alt={p.title} />
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </media-gallery>
                    </div>
                  </div>
                </div>
                <div className="product-form-wrapper lg:row-start-1 lg:col-start-2 lg:self-start">
                  <div className=" bg-background lg:rounded-l md:py-6 lg:p-6 lg:px-0 relative lg:sticky lg:top-[var(--header-offset)] transition-all duration-200 ease-in-out ">
                    <div className="product-info-wrapper">
                      <div className="product-title flex flex-col gap-2 mb-4">
                        <h1 className="font-semibold text-h4">{p.title}</h1>
                        {d.ev && <span className="fa-solid fa-charging-station badge-ev--inline">Phù hợp xe điện</span>}
                        <div className="flex flex-wrap gap-2 items-center mt-2 ">
                          <compare-button>
                            <button aria-label="So sánh" type="button" data-product={p.id} data-product-type={p.compareType} data-portal="#quick-view-compare" className="p-0 text-secondary text-xs font-semibold flex gap-2 items-center">
                              <i className="icon fa-solid fa-right-left"></i>
                              <span>So sánh</span>
                            </button>
                          </compare-button>
                        </div>
                        <div className="group-status flex flex-wrap gap-4 pb-2 items-center">
                          <div className="status status-vendor">
                            <span className="text-sm">Thương hiệu:</span>{" "}
                            {p.vendor ? (
                              <a href={`/collections/all?vendor=${p.vendor.replace(/ /g, "+")}`} className="link text-sm font-semibold underline"> {p.vendor}</a>
                            ) : (
                              <span className="link text-sm">Đang cập nhật</span>
                            )}
                          </div>
                          <div className="status status-sku">
                            <span className="text-sm">Mã sản phẩm:</span>{" "}
                            <span className="text-sm"> {d.sku}</span>
                          </div>
                          <div className="short-description">{d.short}</div>
                        </div>
                        <div className="product-price-group grid rounded-md overflow-hidden mb-2 mt-2" style={{ "--color-flashsale": "#ffffff", "--color-flashsale-bg": "#12161C", "--color-flashsale-timer-bg": "#F5A623", "--color-flashsale-timer": "#ffffff", "--color-flashsale-process": "#F5A623" } as CSSProperties}>
                          {d.flash && (
                            <div className="product-flashsale">
                              <div className="product-flashsale-item flex items-center justify-between gap-3 ">
                                <stock-countdown className="stock-countdown" data-stock-management={d.flash.managed ? "true" : undefined} data-id="section-flashsale-0" data-product-id={p.id} data-type="tag" data-max-qty={d.flash.maxQty} data-real-qty={d.flash.realQty} data-available="true"></stock-countdown>
                                <FlashCountdown />
                              </div>
                            </div>
                          )}
                          <div className="price-box flex items-center flex-wrap gap-2 ">
                            <div className="flex flex-wrap gap-1 items-baseline">
                              {p.price ? <span className="price text-h4">{p.price}</span> : <span className="price-contact text-h4 text-error">Liên hệ</span>}
                              {p.comparePrice && <span className="compare-price text-h6 line-through">{p.comparePrice}</span>}
                            </div>
                            {p.sale && <div className="badge sale-badge p-1">{p.sale}</div>}
                          </div>
                        </div>
                      </div>
                      <PromoCoupons />
                      {d.options.length > 0 && (
                        <div style={BTN_VARS}>
                          <div className="mb-4">
                            <variant-picker data-id={p.id} id={`variant-picker-${p.id}-${template}`}>
                              <div className="variant-picker space-y-5">
                                {d.options.map((o) => (
                                  <div key={o.handle} className={`variant-picker__input flex flex-col items-centers gap-3 pt-2 ${o.tiers ? "combo-tier-picker" : ""}`}>
                                    <div className="variant-picker__label-row flex items-center justify-between gap-3 flex-wrap mb-1">
                                      <div className="text-neutral-400 min-w-[88px]">
                                        {o.tiers ? (
                                          <>
                                            <span className="font-semibold">{o.name}</span>
                                            <span className="currentSelected hidden" data-index={o.handle}>{o.values[o.selected]}</span>
                                          </>
                                        ) : (
                                          <>
                                            <span className="font-semibold">{o.name} :</span>{" "}
                                            <span className="currentSelected " data-index={o.handle}>{o.values[o.selected]}</span>
                                          </>
                                        )}
                                      </div>
                                      {d.sizeChart && (
                                        <portal-opener>
                                          <div data-portal="#size-chart-modal" data-product-type="Dịch vụ">
                                            <button type="button" className="text-neutral-300 btn link p-0 flex gap-1 items-center">
                                              <i className="fa-solid fa-ruler-horizontal lucide lucide-ruler-dimension-line-icon lucide-ruler-dimension-line" style={{ fontSize: "24px" }} aria-hidden="true"></i>
                                              <span className="underline">Xe tôi thuộc cỡ nào?</span>
                                            </button>
                                          </div>
                                        </portal-opener>
                                      )}
                                    </div>
                                    <div className={o.tiers ? "fieldset combo-tier-picker__grid grid grid-cols-3 gap-3" : "fieldset flex flex-wrap gap-2"} data-option={o.handle}>
                                      {o.values.map((v, i) => {
                                        const id = `${handleize(v)}-${o.handle}-${template}`;
                                        const tier = o.tiers?.[i];
                                        if (tier) return (
                                          <div key={v} className="combo-tier-card-wrap">
                                            <input type="radio" id={id} name={`${o.handle}-${template}`} value={v} className="peer hidden " defaultChecked={i === o.selected} />
                                            <label htmlFor={id} className="combo-tier-card flex flex-col items-center gap-1 cursor-pointer relative peer-checked:combo-tier-card--selected">
                                              <span className="combo-tier-card__badge">{tier.badge}</span>
                                              <span className="combo-tier-card__name">{v}</span>
                                              <span className="combo-tier-card__price">{tier.price}</span>
                                              {tier.unitPrice && <span className="combo-tier-card__unit-price">{tier.unitPrice}</span>}
                                            </label>
                                          </div>
                                        );
                                        return (
                                          <div key={v} className="inline-block w-auto min-w-[6rem] ">
                                            <input type="radio" id={id} name={`${o.handle}-${template}`} value={v} className="peer hidden " defaultChecked={i === o.selected} />
                                            <label htmlFor={id} className="text-sm rounded-md btn text-[var(--color-button-primary)] peer-checked:text-[var(--color-button-primary-text)] peer-checked:bg-[var(--color-button-primary)] flex items-center justify-center border border-neutral-50 px-4 py-2 relative cursor-pointer peer-checked:border-[var(--color-button-primary)] transition-all duration-300 ease-out">{v}</label>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </variant-picker>
                          </div>
                        </div>
                      )}
                      <div className="product-cta mb-0 mt-6 ">
                        <div className=" hidden btn--soldout bg-neutral-50 font-semibold mt-2 btn w-full " style={{ pointerEvents: "none" }}>HẾT HÀNG</div>
                        {service && (
                          <div className="service-cta flex flex-col md:flex-row gap-4 mt-4 pt-4 pb-4" style={BTN_VARS}>
                            <a href="https://zalo.me/0859571638" target="_blank" rel="noopener" className="service-cta__zalo font-bold btn btn--secondary w-full border-2 rounded-full flex items-center justify-center gap-2">
                              <i className="fa-solid fa-comment" style={{ fontSize: "18px" }} aria-hidden="true"></i>
                              <span className="btn-label">Chat Zalo báo giá</span>
                            </a>
                            <portal-opener>
                              <button type="button" data-portal="#booking-portal" data-service={p.title} data-variant={d.options[0]?.values[d.options[0].selected]} className="service-cta__book font-bold btn btn--primary w-full rounded-full flex items-center justify-center gap-2">
                                <i className="icon fa-regular fa-calendar"></i>
                                <span className="btn-label">Đặt lịch dịch vụ</span>
                              </button>
                            </portal-opener>
                          </div>
                        )}
                        <form className={service || !p.price ? " hidden " : ""} encType="multipart/form-data" id="add-to-cart-form" action="/cart/add" method="post">
                          <input type="hidden" name="variantId" value={d.variantId} />
                          <div className="flex items-center gap-3 mb-4 ">
                            <div className="w-[88px] text-neutral-400 font-semibold">Số lượng</div>
                            <quantity-input>
                              <div className="custom-number-input product-quantity">
                                <div className="flex flex-row h-10 border border-neutral-50 relative bg-background overflow-hidden h-[3.8rem] w-[13rem] rounded-md">
                                  <button type="button" name="minus" className="h-full w-20 cursor-pointer outline-non p-2">
                                    <i className="m-auto icon fa-solid fa-minus"></i>
                                  </button>
                                  <input type="number" className="focus:outline-none form-quantity w-full focus:ring-transparent text-base font-semibold text-md md:text-base cursor-default flex items-center outline-none bg-transparent border-none text-center" name="quantity" defaultValue="1" min="1" />
                                  <button type="button" name="plus" className=" h-full w-20 rounded-r cursor-pointer p-2">
                                    <i className="m-auto icon fa-solid fa-plus"></i>
                                  </button>
                                </div>
                              </div>
                            </quantity-input>
                          </div>
                          <div className="flex flex-col md:flex-row gap-4 mt-4 pt-4 pb-4" style={BTN_VARS}>
                            <button name="buynow" className=" font-bold btn btn--secondary btn-buynow w-full border-2 rounded-full flex items-center justify-center gap-2">
                              <i className="fa-regular fa-credit-card lucide lucide-credit-card" style={{ fontSize: "18px" }} aria-hidden="true"></i>
                              <span className="btn-label">MUA NGAY</span>
                              <Dots />
                            </button>
                            <button name="addtocart" className=" font-bold btn btn--primary btn-add-to-cart w-full rounded-full flex items-center justify-center gap-2">
                              <i className="fa-solid fa-cart-shopping lucide lucide-shopping-cart" style={{ fontSize: "18px" }} aria-hidden="true"></i>
                              <span className="btn-label">THÊM VÀO GIỎ</span>
                              <Dots />
                            </button>
                          </div>
                        </form>
                      </div>
                      <VideoReview alt={p.title} />
                    </div>
                    <NearestStore />
                    <div className="product-details-tabs-accordions mt-6 mb-6">
                      <tabs-section data-type="product-info-tabs" className="block">
                        <div className="tabs-wrapper flex overflow-x-auto no-scrollbar mb-6">
                          <ul className="heading-tabs list-none flex whitespace-nowrap min-w-max m-0 p-0 pill-style">
                            {(service
                              ? [["svc-tab-desc", "Mô tả dịch vụ"], ["svc-tab-1", "Cam kết & Bảo hành"], ["svc-tab-2", "Chính sách đặt lịch"]]
                              : [["tab-info-desc", "Đặc điểm nổi bật"], ["tab-info-meta-1", "Chính sách đổi trả"], ["tab-info-meta-2", "Chính sách giao hàng"]]
                            ).map(([id, label], i) => (
                              <li key={id} aria-controls={id} className={`tab-btn cursor-pointer ${i ? "" : "active"}`}>{label}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="tabs-content-group">
                          <div id={service ? "svc-tab-desc" : "tab-info-desc"} className="tab-content block">
                            <div className="product-readmore" data-height="300">
                              <div className="prose text-base leading-relaxed w-full max-w-full content overflow-hidden transition-all duration-300 relative" id={service ? undefined : "ega-uti-editable-content"}>
                                <Content />
                              </div>
                              <div className="readmore-btn-wrapper hidden">
                                <button className="readmore-btn-ghost">
                                  <span className="btn-text">Xem thêm</span>{service ? null : " "}<i className="icon fa-solid fa-chevron-down"></i>
                                </button>
                              </div>
                            </div>
                          </div>
                          {service ? <ServiceTabs /> : <ProductTabs />}
                        </div>
                      </tabs-section>
                    </div>
                    <PolicyBlock />
                    <div className="social-share-group mt-6 flex flex-wrap justify-between rounded-lg p-4 gap-3 items-center">
                      <SocialMedia />
                      <div className="flex items-center gap-3">
                        <p className="text-xs font-bold uppercase text-gray-400">Chia sẻ</p>
                        <div className="share-group__list flex gap-3">
                          <a title="facebook-share" className="share-group__item hover:bg-neutral-50 p-2 border border-neutral-50 rounded-full w-[3.6rem] h-[3.6rem] flex items-center justify-center facebook" target="_blank" href={`http://www.facebook.com/sharer.php?u=${href}`}>
                            <i className="fa-brands fa-square-facebook object-contain" style={{ fontSize: "20px" }} aria-label="facebook" role="img"></i>
                          </a>
                          <a title="messenger-share" className="share-group__item hover:bg-neutral-50 messenger p-2 border border-neutral-50 rounded-full w-[3.6rem] h-[3.6rem] flex items-center justify-center lg:hidden" target="_blank" href={`fb-messenger://share/?link=${href}`}>
                            <i className="fa-brands fa-facebook-messenger object-contain" style={{ fontSize: "20px" }} aria-label="messenger" role="img"></i>
                          </a>
                          <a title="pinterest-share" className="share-group__item hover:bg-neutral-50 pinterest p-2 border border-neutral-50 rounded-full w-[3.6rem] h-[3.6rem] flex items-center justify-center " target="_blank" href="https://nadtech.app/">
                            <i className="fa-brands fa-square-pinterest object-contain" style={{ fontSize: "20px" }} aria-label="pinterest" role="img"></i>
                          </a>
                          <a title="twitter-share" className="share-group__item hover:bg-neutral-50 twitter p-2 border border-neutral-50 rounded-full w-[3.6rem] h-[3.6rem] flex items-center justify-center " target="_blank" href="https://nadtech.app/">
                            <i className="fa-brands fa-square-x-twitter object-contain" style={{ fontSize: "20px" }} aria-label="twitter" role="img"></i>
                          </a>
                          <share-button className="share-group__item hover:bg-neutral-50 twitter p-2 border border-neutral-50 rounded-full w-[3.6rem] h-[3.6rem] flex items-center justify-center cursor-pointer ">
                            <i className="fa-solid fa-share-nodes object-contain" style={{ fontSize: "20px" }} aria-label="share" role="img"></i>
                          </share-button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <PolicyDrawer />
              </div>
            </product-form>
          </div>
        </div>
      </div>
      {service && <ServiceSections p={p} />}
      <RelatedProducts
        heading={<a href={d.crumb?.href ?? ""} title="Sản phẩm liên quan">Sản phẩm liên quan</a>}
        query={`(NOT id:${p.id}) AND  (collections:(${crumbCollection?.id ?? ""}))`}
        limit="5"
      />
      {!service && (
        <RelatedProducts id="equalprice-products" heading="Sản phẩm cùng phân khúc" query={`NOT id:${p.id} AND price_min:(<=${price * 1.5} AND >=${price * 0.5})`} limit="5" />
      )}
      <RelatedProducts id="recent-view-coll" heading="Sản phẩm đã xem" recent={p.id} />
    </>
  );
}

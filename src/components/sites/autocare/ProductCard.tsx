import type { CSSProperties } from "react";
import type { Product } from "@/lib/catalog";

const IMG = "max-h-full w-auto aspect-custom object-contain scale-[var(--image-scale)] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2";
const BTN = "btn btn--primary addtocart-btn addtocart-btn--icon w-[3.2rem] h-[3.2rem] p-2 rounded-full aspect-square font-semibold";
const TIP = "whitespace-nowrap px-1.5 py-1 absolute right-0 rounded-sm bg-black text-xs text-white opacity-0 group-hover/option:opacity-100 -top-[2.6rem] transition duration-300 ease-out";
const scale = { "--image-scale": "1" } as CSSProperties;

export type Stock = { section: string; managed?: boolean; maxQty: string; realQty: string };

export function ProductCard({ p, lazy = false, stock }: { p: Product; lazy?: boolean; stock?: Stock }) {
  const href = `/${p.slug}`;
  const [img1, img2] = p.images;
  const loading = lazy ? "lazy" : undefined;
  return (
    <card-product className="card-product card-product--vertical h-full" data-prefetch={href}>
      <div className={`item_product_main overflow-hidden relative transition-transform duration-200 ease-in-out  h-full${stock ? " h-full" : ""}`}>
        <form action="/cart/add" method="post" data-id={`product-actions-${p.id}`} encType="multipart/form-data" className="bg-background relative z-10 m-0   h-full flex flex-col">
          <div className="card-product__top relative  overflow-hidden group/card  ">
            <a className="link aspect-custom flex  w-full relative  overflow-hidden" href={href} title={p.title}>
              <div className="card-product__badges absolute top-2 left-2 z-10 flex items-center gap-3">
                {p.promoTag && (
                  <div className="badge font-semibold text-center product-promo-tag product-promo-tag--service text-xs p-1 md:px-1.5 md:py-1" style={p.promoTag.style as CSSProperties}>
                    {p.promoTag.label}
                  </div>
                )}
                {p.sale && <div className="badge sale-badge font-semibold text-xs p-1 md:px-1.5 md:py-1">{p.sale}</div>}
              </div>
              <picture className="flex-[0_0_100%]">
                <source media="(max-width: 600px)" srcSet={img1} />
                <img className={`card-product__image ${IMG}   transition duration-300 ease-out ${img2 ? "group-hover/card:opacity-0" : ""} `} width={480} height={480} decoding="async" loading={loading} style={scale} src={img1} alt={p.title} />{" "}
              </picture>
              {img2 && " "}
              {img2 && (
                <picture className="flex-[0_0_100%]">
                  <source media="(max-width: 600px)" srcSet={img2} />
                  <img className="card-product__image-2 max-h-full w-auto aspect-custom object-contain opacity-0 scale-[var(--image-scale)] absolute top-1/2 left-1/2   -translate-x-1/2 -translate-y-1/2 z-[0] group-hover/card:opacity-1 group-hover/card:z-[1] group-hover/card:opacity-100 transition duration-300 ease-out" width={480} height={480} decoding="async" loading={loading} style={scale} src={img2} alt={p.title} />{" "}
                </picture>
              )}
            </a>
            <div className="card-product__utilites absolute top-2 right-2 z-10 hidden lg:flex flex-col items-center gap-2 transition duration-300 ease-out">
              <portal-opener>
                <button aria-label="Xem nhanh" type="button" data-product={href} data-portal="#quick-view-product" className="quick-view border bg-background rounded-full  flex items-center justify-center relative active:scale-95 transition-transform ">
                  <i className="icon fa-regular fa-eye"></i>{" "}
                  <span className="absolute opacity-0  bg-black py-1 px-3 whitespace-nowrap transition ease-out duration-300 ">Xem nhanh</span>
                </button>
              </portal-opener>{" "}
              <compare-button>
                <button aria-label="So sánh" type="button" data-product={p.id} data-product-type={p.compareType} data-portal="#quick-view-compare" className="add-compare border bg-background rounded-full flex items-center justify-center active:scale-95 transition-transform ">
                  <i className="icon fa-solid fa-right-left"></i>{" "}
                  <span className="absolute opacity-0  bg-black py-1 px-3 whitespace-nowrap transition ease-out duration-300">So sánh</span>
                </button>
              </compare-button>
            </div>
          </div>
          <div className="card-product__body flex-[auto] flex flex-col  gap-2 px-3 py-3  md:gap-2 md:pb-5 md:px-4">
            <a className="link" href={href} title={p.title}>
              <div className="card-product__vendor text-sm">{p.vendor}</div>
              <div className="card-product__title  font-semibold line-clamp-2 ">{p.title}</div>
            </a>
            <div className="card-product__footer flex items-end gap-2 gap-y-2 mt-auto flex-wrap">
              <div className="card-product__price-row flex-1 flex items-baseline gap-2 flex-wrap">
                <div className="price-box flex justify-between items-center">
                  <div className="flex flex-col gap-1 ">
                    {p.price ? (
                      <>
                        <span className="price whitespace-nowrap">{p.price}</span>
                        {p.comparePrice && (
                          <div className="inline-flex items-center gap-1">
                            <span className="compare-price line-through text-sm whitespace-nowrap">{p.comparePrice}</span>
                          </div>
                        )}
                      </>
                    ) : (
                      <span className="price-contact text-sm  price"> Liên hệ </span>
                    )}
                  </div>
                </div>
              </div>
              {p.action === "booking" ? (
                <div className="relative group/option shrink-0 ml-auto">
                  <span className={TIP}>Đặt lịch</span>{" "}
                  <portal-opener>
                    <button type="button" data-portal="#booking-portal" data-service={p.title} aria-label="Đặt lịch" className={`${BTN} flex justify-center items-center gap-3`}>
                      <i className="icon fa-regular fa-calendar text-[2rem]"></i>
                    </button>
                  </portal-opener>
                </div>
              ) : p.action ? (
                <div className="relative group/option shrink-0 ml-auto">
                  <input type="hidden" name="variantId" value={p.variantId} />{" "}
                  <span className={`${TIP} `}>{p.action === "detail" ? "Tuỳ chọn" : "Thêm vào giỏ"}</span>{" "}
                  <button type="button" className={`${BTN} add_to_cart flex justify-center items-center gap-3`} aria-label={p.action === "detail" ? "Tuỳ chọn" : "Thêm vào giỏ"} data-product={href} data-portal="#quick-view-product" data-action={p.action}>
                    <span className="loading-icon gap-1 hidden items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-[currentColor] rounded-full animate-pulse"></span>{" "}
                      <span className="w-1.5 h-1.5 bg-[currentColor] rounded-full animate-pulse"></span>{" "}
                      <span className="w-1.5 h-1.5 bg-[currentColor] rounded-full animate-pulse"></span>
                    </span>{" "}
                    <span className="flex items-center gap-1">
                      <i className={`icon fa-solid ${p.action === "detail" ? "fa-gear" : "fa-cart-shopping"} text-[2rem]`}></i>
                    </span>
                  </button>
                </div>
              ) : null}
            </div>
            {stock && (
              <stock-countdown className="stock-countdown" data-stock-management={stock.managed ? "true" : undefined} data-id={stock.section} data-product-id={p.id} data-type="tag" data-max-qty={stock.maxQty} data-real-qty={stock.realQty} data-available="true"></stock-countdown>
            )}
          </div>
        </form>
      </div>
    </card-product>
  );
}

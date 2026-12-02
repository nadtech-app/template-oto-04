import type { CSSProperties } from "react";
import type { Product } from "@/lib/catalog";

const BTN = "text-center w-full line-clamp-1 font-semibold btn bg-[var(--color-addtocart-bg)] text-[var(--color-addtocart)] btn-add-to-cart";

// Mobile sticky bar on a product page: cart link plus add-to-cart (or booking for services).
export function ProductCro({ p, service }: { p: Product; service: boolean }) {
  const option = p.detail?.options[0];
  return (
    <>
      <portal-opener style={{ order: "6" }}>
        <a className="cro-btn-item cro-btn-item--cart w-auto flex-shrink-0 flex-grow-0 h-full py-0.5 px-0.5 text-foreground h-full flex flex-col justify-center items-center gap-0.5" title="" data-portal="#cart-drawer" href="/cart">
          <div className="w-4 h-4 relative">
            <i className="fa-solid fa-cart-shopping w-full h-full object-contain" style={{ fontSize: "16px" }} aria-label="Giỏ hàng" role="img"></i>
            <span className="cart-count flex items-center count_item count_item_pr justify-center rounded-full absolute font-semibold">0</span>
          </div>
          <div className="text-ellipsis overflow-hidden max-w-full text-xs text-center line-clamp-1">Giỏ hàng</div>
        </a>
      </portal-opener>
      <portal-opener style={{ order: "6", gridColumn: "span 3" } as CSSProperties}>
        <div className="cro-btn-item w-full cro-btn-item--addtocart" style={{ minWidth: "104px" }}>
          {service ? (
            <button type="button" data-portal="#booking-portal" data-service={p.title} data-variant={option?.values[option.selected]} className={BTN}>
              <i className="icon fa-regular fa-calendar"></i> Đặt lịch dịch vụ
            </button>
          ) : (
            <button data-product={`/${p.slug}`} data-product-id={p.id} data-portal="#quick-view-product" className={`${BTN} w-full `}>{p.price ? "Thêm vào giỏ" : "Liên hệ"}</button>
          )}
        </div>
      </portal-opener>
    </>
  );
}

import type { CSSProperties } from "react";

export function Popups() {
  return (
    <>
      <coupon-drawer id="coupon-drawer" data-type="drawer" data-animation="slide-in-right" style={{ "--dialog-max-width": "52rem" } as CSSProperties}>
        <dialog className="portal-dialog">
          <div className=" w-full h-full flex ">
            <div className="portal-overlay"></div>
            <div className="portal-inner grid grid-rows-[auto_1fr_auto] w-full ml-auto bg-background h-screen px-4 pb-4 animation">
              <div className="portal-header px-3 pb-3 pt-5 ">
                <div className="font-semibold text-h6 md:text-h4 flex items-center gap-2">
                  <i className="icon fa-solid fa-arrow-left text-h6 md:text-h4 cursor-pointer" id="PortalClose-coupon-drawer"></i>
                  Chọn mã giảm giá
                </div>
              </div>
              <div className="coupon-list py-4"></div>
              <div></div>
            </div>
          </div>
        </dialog>
      </coupon-drawer>
      {" "}
      <coupon-modal className="portal portal--modal portal--modal-sm" id="coupon-modal" data-type="modal" data-animation="fade-in">
        <dialog className="portal-dialog">
          <div className="flex items-center justify-center w-full h-full p-3">
            <div className="portal-overlay"></div>
            <div className="portal-inner animation coupon-modal-inner">
              <button type="button" id="PortalClose-coupon-modal" className="portal-close-button w-[3.2rem] h-[3.2rem] rounded-full flex items-center justify-center active:scale-95 transition-transform hover:animate-spin">
                <i className="icon fa-solid fa-xmark"></i>
              </button>
              <div className="coupon-modal-content p-6 md:p-8 rounded-2xl bg-background h-full rounded-md">
                <div className="coupon-modal-header text-center mb-6">
                  <h3 className="coupon-modal-title text-2xl md:text-3xl font-bold mb-2">
                    Mã ưu đãi{" "}
                    <span>
                      dành cho bạn
                    </span>
                  </h3>
                  <p className="coupon-modal-subtitle text-sm text-neutral-300"></p>
                </div>
                <div className="coupon-modal-code-box mb-6">
                  <div className="coupon-code-display">
                    <span className="coupon-code-text"></span>
                  </div>
                </div>
                <p className="coupon-desc-title">
                  Điều kiện áp dụng
                </p>
                <div className="coupon-desc mb-6"></div>
                <p className="coupon-modal-expiry mb-6"></p>
                <div className="coupon-modal-actions grid gap-3">
                  <copy-button data-copied-text="Đã sao chép">
                    <input type="hidden" value="" />
                    <button type="button" className="btn copy-button w-full font-semibold btn--primary py-3">
                      <i className="fa-regular fa-copy lucide lucide-copy w-4 h-4" style={{ fontSize: "24px" }} aria-hidden="true"></i>
                      {" "}
                      <span>
                        Sao chép
                      </span>
                    </button>
                  </copy-button>
                </div>
              </div>
            </div>
          </div>
        </dialog>
      </coupon-modal>
      {" "}
      <compare-qv className="portal portal--modal" id="quick-view-compare" data-type="modal" data-animation="slide-in-bottom">
        <dialog className="portal-dialog">
          <div className=" flex items-center justify-center w-full">
            <div className="portal-overlay "></div>
            <div className="portal-inner bg-background rounded-sm animation">
              <button type="button" id="PortalClose-quick-view" className="absolute active:scale-95 transition-transform right-0 p-3 bg-background rounded-sm flex items-center justify-center gap-2 link">
                Thu gọn
                <i className="icon fa-solid fa-chevron-down"></i>
              </button>
              <div className="compare-product-list"></div>
            </div>
          </div>
        </dialog>
      </compare-qv>
      {" "}
      <portal-opener className="compare-opener hidden">
        <div className=" cursor-pointer font-semibold btn btn--secondary bg-background" data-portal="#quick-view-compare">
          <p className="flex items-center gap-1">
            <span className="line-clamp-1">
              So sánh
            </span>
            <span className="compare-count"></span>
            <i className="ico fa-solid fa-right-left"></i>
          </p>
        </div>
      </portal-opener>
      {" "}
      <promo-popup className="portal portal--modal" id="promo-popup" data-type="modal" data-animation="fade-in" data-trigger="exit" data-delay="5" data-scroll="45" data-reshow-hours="12">
        <dialog className="portal-dialog">
          <div className="flex items-center justify-center w-full h-full p-4">
            <div className="portal-overlay"></div>
            <div className="promo-card relative z-10 animation">
              <button type="button" id="PortalClose-promo-popup" className="promo-card__close portal-close-button w-[3.2rem] h-[3.2rem] rounded-full border border-white/70 text-white flex items-center justify-center active:scale-95 transition-transform hover:rotate-90">
                <i className="icon fa-solid fa-xmark"></i>
              </button>
              {" "}
              <a href="/collections/all" title="Click ngay để nhận ưu đãi hot!!" className="promo-card__link">
                <div className="promo-card__media" style={{ backgroundImage: "url('/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/banner-popup-img.webp')" }}></div>
              </a>
            </div>
          </div>
        </dialog>
      </promo-popup>
    </>
  );
}

"use client";
import type { CSSProperties } from "react";

export function Drawers() {
  return (
    <>
      <portal-component className="portal portal--drawer" id="search-drawer" data-type="drawer" data-animation="slide-in-right" style={{ "--dialog-max-width": "52rem" } as CSSProperties}>
        <dialog className="portal-dialog">
          <div className=" w-full h-full flex">
            <div className="portal-overlay"></div>
            <div className="portal-inner w-full ml-auto bg-background overflow-auto h-screen px-4 animation">
              <div className="portal-header px-3 pb-3 pt-5 ">
                <div className="font-semibold text-h6 md:text-h4 flex items-center gap-2">
                  <i className="icon fa-solid fa-arrow-left text-h6 md:text-h4" id="PortalClose-search-drawer"></i>
                  Tìm kiếm
                </div>
              </div>
              <div className="search-bar relative">
                <div className="search-bar relative ">
                  <quick-search className="quick-search">
                    <form action="/search" method="get" className="m-0 flex bg-background pl-1 py-1 rounded items-center relative border border-neutral-50" role="search">
                      <select className="form-select border-0 focus:ring-transparent collection-options" aria-label="Danh mục sản phẩm">
                        <option value="">
                          Danh mục sản phẩm
                        </option>
                        <option value="4352125">
                          Dịch vụ chăm xe
                        </option>
                      </select>
                      <div className="search-input-group w-full relative flex items-center">
                        <input type="text" name="query" defaultValue="" autoComplete="off" className="border-0 bg-transparent focus:ring-transparent p-0 w-full text-base text-foreground pr-3 text-ellipsis" required data-placeholder="Tìm theo tên sản phẩm...; Tìm theo thương hiệu...;" placeholder="Tìm theo tên sản phẩm..." />
                        <input type="hidden" name="type" value="product" />
                        <button type="submit" aria-label="search" className="search-button btn flex items-center justify-center transition-all duration-150 hover:scale-125 ">
                          <i className="icon fa-solid fa-magnifying-glass"></i>
                        </button>
                      </div>
                    </form>
                    <div className="search-dropdown absolute bottom-0 top-full mt-1 left-0 bg-background rounded-lg py-3 text-foreground w-full px-2">
                      <div className="search-loading absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full z-[1] bg-background flex items-center justify-center">
                        <span className="loading-icon gap-1 hidden items-center justify-center">
                          <span className="w-1.5 h-1.5 bg-[currentColor] rounded-full animate-pulse"></span>
                          <span className="w-1.5 h-1.5 bg-[currentColor] rounded-full animate-pulse"></span>
                          <span className="w-1.5 h-1.5 bg-[currentColor] rounded-full animate-pulse"></span>
                        </span>
                      </div>
                      <div className="search-result space-y-3"></div>
                      <div className="search-history-list border-neutral-50"></div>
                      <div className="search-keywords space-y-2 pt-2 px-2 ">
                        <span className="font-semibold">
                          Từ khóa phổ biến
                        </span>
                        <div className="search-keyword-list flex gap-1 items-center flex-wrap">
                          <a href="/search?q=R%E1%BB%ADa+xe&type=product" className="search-keyword text-secondary px-3 py-1 bg-relative rounded-full inline-flex items-center justify-center hover:border-secondary border border-transparent" title="">
                            Rửa xe
                          </a>
                          <a href="/search?q=+Ph%E1%BB%A7+ceramic&type=product" className="search-keyword text-secondary px-3 py-1 bg-relative rounded-full inline-flex items-center justify-center hover:border-secondary border border-transparent" title="">
                            Phủ ceramic
                          </a>
                          <a href="/search?q=+D%C3%A1n+phim+c%C3%A1ch+nhi%E1%BB%87t&type=product" className="search-keyword text-secondary px-3 py-1 bg-relative rounded-full inline-flex items-center justify-center hover:border-secondary border border-transparent" title="">
                            Dán phim cách nhiệt
                          </a>
                          <a href="/search?q=+Detailing+n%E1%BB%99i+th%E1%BA%A5t&type=product" className="search-keyword text-secondary px-3 py-1 bg-relative rounded-full inline-flex items-center justify-center hover:border-secondary border border-transparent" title="">
                            Detailing nội thất
                          </a>
                          <a href="/search?q=+%C4%90%C3%A1nh+b%C3%B3ng+s%C6%A1n&type=product" className="search-keyword text-secondary px-3 py-1 bg-relative rounded-full inline-flex items-center justify-center hover:border-secondary border border-transparent" title="">
                            Đánh bóng sơn
                          </a>
                        </div>
                      </div>
                    </div>
                  </quick-search>
                </div>
              </div>
            </div>
          </div>
        </dialog>
      </portal-component>
      {" "}
      <quick-view className="portal portal--modal" id="quick-view-product" data-type="modal" data-animation="scale-in-hor-left">
        <dialog className="portal-dialog">
          <div className=" flex items-center justify-center w-full h-full">
            <div className="portal-overlay"></div>
            <div className="portal-inner h-full ">
              <button type="button" id="PortalClose-quick-view-product" data-animation="fade-in" className="portal-close-button animation rounded-full w-[3.2rem] h-[3.2rem] border flex items-center justify-center active:scale-95 transition-transform hover:animate-spin">
                <i className="icon fa-solid fa-xmark"></i>
              </button>
              <div className="product-wrapper animation bg-background w-full h-full md:rounded-lg"></div>
              <span className="loading-icon gap-1 hidden items-center justify-center">
                <span className="w-1.5 h-1.5 bg-[currentColor] rounded-full animate-pulse"></span>
                <span className="w-1.5 h-1.5 bg-[currentColor] rounded-full animate-pulse"></span>
                <span className="w-1.5 h-1.5 bg-[currentColor] rounded-full animate-pulse"></span>
              </span>
            </div>
          </div>
        </dialog>
      </quick-view>
      {" "}
      <cart-drawer className="portal portal--drawer" id="cart-drawer" data-type="drawer" data-animation="slide-in-right" style={{ "--dialog-max-width": "52rem" } as CSSProperties}>
        <dialog className="portal-dialog">
          <div className=" w-full h-full flex">
            <div className="portal-overlay"></div>
            <div className=" cart-drawer-related-products animation fade-in flex items-center justify-center" data-animation="fade-in" id="PortalClose-cart-related-drawer">
              <related-products className="cart-releated-products w-full fade-in dnone lg:block hidden" data-limit="5">
                <carousel-slider>
                  <div className="embla lg:pb-[var(--spacing-10)]">
                    <h2 className="text-h4 text-center mb-5 font-semibold text-white">
                      Sản phẩm gợi ý
                    </h2>
                    <div className="embla__viewport">
                      <div className="embla__container product-list h-inherit [&>div]:px-2 [&>div]:w-full md:[&>div]:w-[75%] xl:[&>div]:w-1/3 [&>div]:grow-0 [&>div]:shrink-0 [&>div:first-child]:ml-auto [&>div:last-child]:mr-auto "></div>
                    </div>
                    <div className="embla__buttons dnone md:block">
                      <button className="embla__button embla__button--prev" onClick={(e) => e.stopPropagation()} type="button">
                        <i className="icon fa-solid fa-chevron-left"></i>
                      </button>
                      {" "}
                      <button className="embla__button embla__button--next " onClick={(e) => e.stopPropagation()} type="button">
                        <i className="icon fa-solid fa-chevron-right"></i>
                      </button>
                    </div>
                  </div>
                </carousel-slider>
              </related-products>
            </div>
            <div className="portal-inner w-full bg-background animation h-full">
              <cart-form className="h-full">
                <form className="cart-form h-full" action="/cart" method="post">
                  <div className="cart grid grid-rows-[auto_1fr_auto]">
                    <div className="portal-header pt-4 px-4 flex justify-between items-center border-b pb-3 border-neutral-50 px-4">
                      <p className="text-h6 md:text-h4">
                        Giỏ hàng
                      </p>
                      <button type="button" id="PortalClose-cart-crawer" className="w-[3.2rem] h-[3.2rem] rounded-full border border-neutral-50 text-neutral-200 flex items-center justify-center active:scale-95 transition-transform hover:bg-neutral-50">
                        <i className="icon fa-solid fa-xmark"></i>
                      </button>
                    </div>
                    <div className="cart-left p-4 overflow-y-auto flex flex-col">
                      <rewards-bar></rewards-bar>
                      <div className="cart-table"></div>
                      <div className="lg:hidden w-full mt-auto">
                        <related-products className="cart-releated-products" data-query="(id:89788347)OR         (id:89788345)OR         (id:89788342)OR         (id:89788337)OR         (id:89788334)OR         (id:89788329)" data-product-type="row">
                          <div className=" mb-2">
                            <h2 className="text-base font-semibold">
                              Sản phẩm gợi ý
                            </h2>
                          </div>
                          <div className="overflow-hidden">
                            <div className="flex overflow-x-auto no-scrollbar product-list [&>div]:flex-grow-0 [&>div]:flex-shrink-0 [&>div]:w-[75%] gap-2 "></div>
                          </div>
                        </related-products>
                      </div>
                    </div>
                    <div className="cart-right p-4">
                      <div className="cart-summary"></div>
                    </div>
                    <div className="cart-empty"></div>
                  </div>
                </form>
              </cart-form>
            </div>
          </div>
        </dialog>
      </cart-drawer>
      {" "}
      <portal-component className="portal portal--drawer" id="cart-note-drawer" data-type="drawer" data-animation="slide-in-right" style={{ "--dialog-max-width": "52rem" } as CSSProperties}>
        <dialog className="portal-dialog">
          <div className=" w-full h-full flex">
            <div className="portal-overlay"></div>
            <div className="portal-inner w-full ml-auto bg-background h-screen px-4 animation">
              <div className="portal-header px-3 pb-3 pt-5 ">
                <div className="font-semibold text-h4 flex items-center gap-2">
                  <i className="icon fa-solid fa-arrow-left cursor-pointer text-h6 md:text-h4" id="PortalClose-cart-note-drawer"></i>
                  Ghi chú đơn hàng
                </div>
              </div>
              <div className="r-bill px-3">
                <cart-note>
                  <form>
                    <div className="form-group">
                      <label className="label block mb-2">
                        Ghi chú
                      </label>
                      {" "}
                      <textarea className="form-textarea" name="note" rows={6} />
                    </div>
                    <button type="submit" className="btn w-full mt-5 btn--large font-semibold btn--primary inline-flex justify-center items-center gap-2">
                      Lưu thông tin
                    </button>
                  </form>
                </cart-note>
              </div>
            </div>
          </div>
        </dialog>
      </portal-component>
      {" "}
      <cart-vat-drawer className="portal portal--drawer" id="cart-vat-drawer" data-type="drawer" data-animation="slide-in-right" style={{ "--dialog-max-width": "52rem" } as CSSProperties}>
        <dialog className="portal-dialog">
          <div className=" w-full h-full flex">
            <div className="portal-overlay"></div>
            <div className="portal-inner w-full ml-auto bg-background h-screen px-4 animation">
              <div className="portal-header px-3 pb-3 pt-5 ">
                <div className="font-semibold text-h6 md:text-h4 flex items-center gap-2">
                  <i className="icon fa-solid fa-arrow-left text-h6 md:text-h4 cursor-pointer" id="PortalClose-cart-vat-drawer"></i>
                  Xuất hóa đơn công ty
                </div>
              </div>
              <div className="r-bill px-3">
                <form>
                  <div className="bill-field space-y-3 ">
                    <div className="flex items-center">
                      <div className="flex items-center ">
                        <input className="invoice" type="hidden" name="attributes[Xuất hóa đơn]" value="không" />
                        <input className="invoice-checkbox form-checkbox" type="checkbox" />
                      </div>
                      <div className="ml-2 text-sm">
                        <label>
                          Xuất hóa đơn
                        </label>
                      </div>
                    </div>
                    <vat-lookup className="form-group block" data-active="">
                      <label className="label block mb-2" htmlFor="vat-tax-code-drawer">
                        Mã số thuế
                      </label>
                      <div className="vat-lookup-control">
                        <input type="text" id="vat-tax-code-drawer" inputMode="numeric" autoComplete="off" maxLength={14} className="form-input" name="attributes[Mã số thuế]" defaultValue="" data-vat-code="" data-rules="['minLength:10','required']" data-messages="{ 'minLength:10': 'Số kí tự tối thiểu [size]', 'require':'Trường này không được bỏ trống' }" placeholder="Mã số thuế" />
                        {" "}
                        <button type="button" className="vat-lookup-btn" data-vat-search="" disabled>
                          <span className="vat-lookup-spinner" aria-hidden="true"></span>
                          <span className="vat-lookup-btn-label">
                            Tra cứu
                          </span>
                        </button>
                      </div>
                      <span className="vat-lookup-status block mt-2 text-sm" role="status" aria-live="polite"></span>
                      <span className="error text-error mt-2 block "></span>
                    </vat-lookup>
                    <div className="form-group">
                      <label className="label block mb-2">
                        Tên công ty
                      </label>
                      {" "}
                      <input type="text" className="form-input" name="attributes[Tên công ty]" defaultValue="" data-vat-name="" data-rules="['required']" data-messages="{'required':'Trường này không được bỏ trống' }" placeholder="Tên công ty" />
                      <span className="error text-error mt-2 block "></span>
                    </div>
                    <div className="form-group">
                      <label className="label block mb-2">
                        Địa chỉ công ty
                      </label>
                      {" "}
                      <textarea className="form-textarea" data-vat-address="" data-rules="['required']" data-messages="{'required':'Trường này không được bỏ trống' }" name="attributes[Địa chỉ công ty]" placeholder="Địa chỉ công ty" />
                      <span className="error text-error mt-2 block "></span>
                    </div>
                    <div className="form-group">
                      <label className="label block mb-2">
                        Email nhận hóa đơn
                      </label>
                      {" "}
                      <input type="email" className="form-input" name="attributes[Email nhận hóa đơn]" defaultValue="" placeholder="Email nhận hóa đơn" data-rules="['required','email']" data-messages="{'required':'Trường này không được bỏ trống', 'email': 'Email không đúng định dạng' }" />
                      <span className="error text-error mt-2 block "></span>
                    </div>
                  </div>
                  <button type="submit" className="btn w-full mt-5 btn--large font-semibold btn--primary inline-flex justify-center items-center gap-2">
                    Lưu thông tin
                  </button>
                  {" "}
                  <button type="button" className="vat-clear-btn" data-vat-clear="">
                    Xoá thông tin hoá đơn
                  </button>
                </form>
              </div>
            </div>
          </div>
        </dialog>
      </cart-vat-drawer>
      {" "}
      <portal-component className="portal portal--drawer" id="cart-delivery-drawer" data-type="drawer" data-animation="slide-in-right" style={{ "--dialog-max-width": "52rem" } as CSSProperties}>
        <dialog className="portal-dialog">
          <div className=" w-full h-full flex">
            <div className="portal-overlay"></div>
            <div className="portal-inner w-full ml-auto bg-background h-screen px-4 animation">
              <div className="portal-header px-3 pb-3 pt-5 ">
                <div className="font-semibold text-h6 md:text-h4 flex items-center gap-2">
                  <i className="icon fa-solid fa-arrow-left text-h4 cursor-pointer" id="PortalClose-cart-delivery-drawer"></i>
                  Hẹn giờ nhận hàng
                </div>
              </div>
              <div className="r-bill px-3">
                <cart-delivery>
                  <form>
                    <div className="cart-delivery-time py-4">
                      <div className="grid gap-2">
                        <div className="flex items-center">
                          <div className="flex items-center ">
                            <input id="use-delivery" type="hidden" name="attributes[Hẹn giờ nhận hàng]" value="cart.attributes[Hẹn giờ nhận hàng]" />
                            <input id="delivery-enabled" type="checkbox" className="form-checkbox" />
                          </div>
                          <div className="ml-2 text-sm">
                            <label htmlFor="delivery-enabled" className="">
                              Hẹn giờ nhận hàng
                            </label>
                          </div>
                        </div>
                        <div>
                          <label htmlFor="delivery-date-input" className="label block mb-1 text-base">
                            Ngày nhận hàng
                          </label>
                          <div className="relative">
                            <i className="icon fa-regular fa-calendar text-neutral-200 top-1/2 left-2 -translate-y-1/2 absolute"></i>
                            <datepicker-input className="datepicker-input">
                              <input type="text" defaultValue="" name="attributes[Ngày nhận hàng]" id="delivery-date-input" className="form-input pl-2 pl-[var(--spacing-6-5)] py-2.5 min-h-[4rem]" />
                            </datepicker-input>
                          </div>
                        </div>
                        <div>
                          <label htmlFor="delivery-time" className="label block mb-1 text-base ">
                            Thời gian nhận hàng
                          </label>
                          {" "}
                          <select defaultValue="" id="delivery-time" name="attributes[Thời gian nhận hàng]" className="form-select min-h-[4rem] px-2 py-2.5 border-neutral-50">
                            <option value="">
                              Chọn thời gian
                            </option>
                            <option value="08h00 - 12h00">
                              08h00 - 12h00
                            </option>
                            <option value="14h00 - 18h00">
                              14h00 - 18h00
                            </option>
                            <option value="19h00 - 21h00">
                              19h00 - 21h00
                            </option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <button type="submit" className="btn w-full mt-5 btn--large font-semibold btn--primary inline-flex justify-center items-center gap-2">
                      Lưu thông tin
                    </button>
                  </form>
                </cart-delivery>
              </div>
            </div>
          </div>
        </dialog>
      </portal-component>
    </>
  );
}

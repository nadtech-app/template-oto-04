"use client";
export function AddToCartPopup() {
  return (
    <>
      <add-to-cart-popup className="portal" id="add-to-cart-popup" data-animation="fade-in">
        <dialog className="portal-dialog">
          <div className="flex items-center justify-center w-full h-full p-4">
            <div className="portal-overlay"></div>
            <div className="portal-inner popup-content max-w-[400px] relative w-full">
              <button type="button" id="PortalClose-add-to-cart-popup" className="portal-close-button">
                <i className="icon fa-solid fa-xmark"></i>
              </button>
              <div className="popup-content w-full bg-white rounded ">
                <div className="popup-header text-success bg-relative py-2 px-4">
                  <span className="font-semibold">
                    Thêm vào giỏ hàng thành công
                  </span>
                </div>
                <div className="popup-body ">
                  <div className="popup-product-item grid grid-cols-[80px_1fr] gap-2 p-4">
                    <div>
                      <div className="popup-product-title font-semibold"></div>
                      <div className="popup-product-variant text-neutral-200 text-sm"></div>
                    </div>
                  </div>
                </div>
                <div className="popup-footer p-4 border-t border-neutral-50">
                  <div className="flex gap-2 justify-between">
                    Giỏ hàng hiện có
                    <div className="whitespace-nowrap text-right">
                      <div className="popup-cart-total price font-semibold"></div>
                      <div className="text-neutral-200">
                        (
                        <span className="popup-cart-quantity"></span>
                        {" "}sản phẩm)
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-4">
                    <button type="button" className="btn w-full btn--secondary inline-flex justify-center items-center gap-2 text-sm" onClick={() => document.querySelector<HTMLElement & { hide(): void }>("#add-to-cart-popup")?.hide()}>
                      Quay lại
                    </button>
                    <button type="button" className="btn btn-cart btn--primary inline-flex justify-center items-center gap-2 w-full text-sm">
                      Xem giỏ hàng
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </dialog>
      </add-to-cart-popup>
    </>
  );
}

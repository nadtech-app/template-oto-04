import type { CSSProperties } from "react";

export function Modals() {
  return (
    <>
      <error-popup className="portal portal--modal portal--modal-sm" id="error-modal" data-type="modal" data-animation="fade-in">
        <dialog className="portal-dialog">
          <div className=" flex items-start justify-end p-3 w-full h-full">
            <div className="portal-overlay"></div>
            <div className="portal-inner animation ">
              <div className="error-list flex gap-4 flex-col items-end"></div>
            </div>
          </div>
        </dialog>
      </error-popup>
      {" "}
      <div className="modal-live ">
        <div className="modal-live--inner">
          <template id="live-template">
            <iframe src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Ffacebook%2Fvideos%2F644342003942740%2F&show_text=false&width=560&t=0" width={560} height={476} style={{ border: "none", overflow: "hidden" }} allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen></iframe>
          </template>
          <div className="modal-live-iframe"></div>
          <div className="btn-close--live">
            <i className="fa-solid fa-circle-xmark" style={{ fontSize: "22px", color: "#373535" }} aria-hidden="true"></i>
          </div>
        </div>
      </div>
      {" "}
      <size-chart-modal className="portal portal--modal loading" id="size-chart-modal" data-type="modal" data-animation="fade-in" data-page="huong-dan-chon-co-xe" data-chart-title="Bảng phân loại cỡ xe" data-fallback="first" style={{ "--dialog-index": "4000" } as CSSProperties}>
        <dialog className="portal-dialog">
          <div className="flex items-center justify-center w-full h-full p-3">
            <div className="portal-overlay"></div>
            <div className="size-chart-modal portal-inner relative flex items-center justify-center">
              <button type="button" id="PortalClose-size-chart-modal" data-animation="fade-in" className="portal-close-button animation rounded-full w-[3.2rem] h-[3.2rem] border flex items-center justify-center active:scale-95 transition-transform hover:animate-spin absolute top-2 right-2 z-50 bg-white shadow-lg">
                <i className="icon fa-solid fa-xmark"></i>
              </button>
              <div className="animation w-full max-w-[700px] max-h-[80vh] rounded-lg flex flex-col bg-white shadow-2xl">
                <div className="size-chart-modal-header bg-gradient-to-r from-white to-neutral-5 px-6 py-5 flex-shrink-0">
                  <h2 className="text-h4 font-bold text-neutral-90 tracking-tight">
                    Hướng dẫn chọn cỡ xe
                  </h2>
                  <p className="text-neutral-60 mt-1">
                    Xác định đúng cỡ xe để chọn đúng gói dịch vụ và mức giá
                  </p>
                </div>
                <div className="flex-1 overflow-y-auto overflow-x-hidden bg-gradient-to-b from-white to-neutral-5">
                  <div id="tab-size-chart" className="tab-content active">
                    <div className="p-6 pb-4">
                      <label className="block text-sm font-semibold mb-3 text-neutral-80 flex items-center gap-2">
                        <i className="fa-solid fa-tag w-4 h-4 text-primary" aria-hidden="true"></i>
                        Chọn nhóm dịch vụ
                      </label>
                      {" "}
                      <select id="product-type-selector" className="w-full px-4 py-3 border-1 shadow-sm rounded-lg">
                        <option value="">
                          -- Chọn nhóm dịch vụ --
                        </option>
                      </select>
                    </div>
                    <div className="size-chart-table-container px-6 pb-6">
                      <div className="size-chart-table-wrapper overflow-x-auto"></div>
                    </div>
                  </div>
                  <div className="size-chart-content prose text-base max-w-full p-4 hidden"></div>
                </div>
              </div>
            </div>
          </div>
        </dialog>
      </size-chart-modal>
      {" "}
      <portal-component className="portal portal--modal portal--modal-sm" id="hot-spot-modal" data-type="modal" data-animation="fade-in">
        <dialog className="portal-dialog">
          <div className="portal-inner animation ">
            <div className="hot-spot-content fixed bottom-0 left-0 min-h-[80px] flex items-center"></div>
          </div>
        </dialog>
      </portal-component>
    </>
  );
}

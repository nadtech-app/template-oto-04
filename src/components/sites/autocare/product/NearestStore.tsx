import type { CSSProperties } from "react";

export function NearestStore() {
  return (
    <>
      <nearest-store className="portal portal--modal" id="nearest-store" data-type="modal" data-animation="fade-in" data-spreadsheet="https://docs.google.com/spreadsheets/d/1MqjffQFjSVm0rjs2-mbloYHEFiSKoR62MAGjyysGmKY/edit?usp=sharing" style={{ "--dialog-max-width": "64rem" } as CSSProperties}>
        <dialog className="portal-dialog">
          <div className="w-full h-full flex items-center justify-center">
            <div className="portal-overlay"></div>
            <div className="nearest-store animation bg-background rounded-sm relative w-full">
              <div className="nearest-store__header flex items-center justify-between gap-3">
                <h3 className="text-h5 font-semibold">
                  Tìm cửa hàng
                </h3>
                <button type="button" id="PortalClose-nearest-store" className="nearest-store__close" aria-label="Đóng">
                  <i className="icon fa-solid fa-xmark"></i>
                </button>
              </div>
              <p className="nearest-store__status" data-store-status="" hidden></p>
              <div className="nearest-store__search">
                <i className="icon fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                {" "}
                <input type="search" className="nearest-store__search-input" data-store-search="" placeholder="Tìm theo tên cửa hàng, địa chỉ hoặc tỉnh thành…" aria-label="Tìm cửa hàng" />
              </div>
              <ul className="nearest-store__list" data-store-list=""></ul>
            </div>
          </div>
        </dialog>
      </nearest-store>
    </>
  );
}

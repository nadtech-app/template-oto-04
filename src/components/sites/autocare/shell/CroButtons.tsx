import type { Product } from "@/lib/catalog";
import { ProductCro } from "./ProductCro";

export function CroButtons({ template, product, service = false }: { template: string; product?: Product; service?: boolean }) {
  return (
    <>
      <div data-template={template} className="cro-btns sticky md:hidden block z-10 min-h-[5.6rem] bottom-0 left-0 slide-in-bottom ">
        <div className=" bg-background rounded-t-sm w-full min-h-[5.6rem] px-2 justify-between items-center inline-flex slide-in-bottom" style={{ boxShadow: "var(--shadow-l)" }}>
          <div className="cro-btns-container w-full h-full justify-center items-center gap-0.5 grid grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
            {product ? <ProductCro p={product} service={service} /> : (<>
            <a className="cro-btn-item cro-btn-item--1 w-auto flex-shrink-0 flex-grow-0 h-full py-0.5 px-0.5 text-foreground h-full flex flex-col justify-center items-center gap-0.5" title="Khuyến mãi" href="/collections/all" style={{ order: "3" }}>
              <div className="w-4 h-4 relative ">
                <i className="fa-solid fa-percent w-full h-full object-contain" style={{ fontSize: "16px" }} aria-label="Khuyến mãi" role="img"></i>
              </div>
              <div className="text-ellipsis overflow-hidden max-w-full text-xs text-center line-clamp-1">
                Khuyến mãi
              </div>
            </a>
            <a className="cro-btn-item cro-btn-item--2 w-auto flex-shrink-0 flex-grow-0 h-full py-0.5 px-0.5 text-foreground h-full flex flex-col justify-center items-center gap-0.5" title="Sản phẩm" href="/collections/all" style={{ order: "1" }}>
              <div className="w-4 h-4 relative ">
                <i className="fa-solid fa-table-cells-large w-full h-full object-contain" style={{ fontSize: "24px" }} aria-label="Sản phẩm" role="img"></i>
              </div>
              <div className="text-ellipsis overflow-hidden max-w-full text-xs text-center line-clamp-1">
                Sản phẩm
              </div>
            </a>
            <a className="cro-btn-item cro-btn-item--3 w-auto flex-shrink-0 flex-grow-0 h-full py-0.5 px-0.5 text-foreground h-full flex flex-col justify-center items-center gap-0.5" title="Cửa hàng" href="/pages/he-thong-cua-hang" style={{ order: "2" }}>
              <div className="w-4 h-4 relative ">
                <i className="fa-solid fa-location-dot w-full h-full object-contain" style={{ fontSize: "24px" }} aria-label="Cửa hàng" role="img"></i>
              </div>
              <div className="text-ellipsis overflow-hidden max-w-full text-xs text-center line-clamp-1">
                Cửa hàng
              </div>
            </a>
            <a className="cro-btn-item cro-btn-item--4 w-auto flex-shrink-0 flex-grow-0 h-full py-0.5 px-0.5 text-foreground h-full flex flex-col justify-center items-center gap-0.5" title="Blog" href="/tin-tuc" style={{ order: "4" }}>
              <div className="w-4 h-4 relative ">
                <i className="fa-brands fa-blogger-b w-full h-full object-contain" style={{ fontSize: "24px" }} aria-label="Blog" role="img"></i>
              </div>
              <div className="text-ellipsis overflow-hidden max-w-full text-xs text-center line-clamp-1">
                Blog
              </div>
            </a>
            <a className="cro-btn-item cro-btn-item--5 w-auto flex-shrink-0 flex-grow-0 h-full py-0.5 px-0.5 text-foreground h-full flex flex-col justify-center items-center gap-0.5" title="Cá nhân" href="/account" style={{ order: "5" }}>
              <div className="w-4 h-4 relative ">
                <i className="fa-regular fa-id-badge w-full h-full object-contain" style={{ fontSize: "24px" }} aria-label="Cá nhân" role="img"></i>
              </div>
              <div className="text-ellipsis overflow-hidden max-w-full text-xs text-center line-clamp-1">
                Cá nhân
              </div>
            </a>
            <portal-opener style={{ order: "0" }}>
              <button type="button" data-portal="#booking-portal" title="Đặt lịch" className="cro-btn-item cro-btn-item--booking w-auto flex-shrink-0 flex-grow-0 h-full py-0.5 px-0.5 text-primary flex flex-col justify-center items-center gap-0.5">
                <span className="w-4 h-4 relative flex items-center justify-center">
                  <i className="icon fa-regular fa-calendar text-4"></i>
                </span>
                <span className="text-ellipsis overflow-hidden max-w-full text-xs text-center line-clamp-1">
                  Đặt lịch
                </span>
              </button>
            </portal-opener>
            </>)}
          </div>
        </div>
      </div>
    </>
  );
}

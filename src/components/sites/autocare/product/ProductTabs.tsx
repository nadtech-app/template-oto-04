export function ProductTabs() {
  return (
    <>
      <div id="tab-info-meta-1" className="tab-content hidden">
        <div className="product-readmore" data-height="300">
          <div className="prose text-base leading-relaxed w-full max-w-full content">
            <page-content data-page="chinh-sach-doi-tra" data-defer="true">
              <div className="content"></div>
            </page-content>
          </div>
          <div className="readmore-btn-wrapper hidden">
            <button className="readmore-btn-ghost">
              <span className="btn-text">
                Xem thêm
              </span>
              {" "}
              <i className="icon fa-solid fa-chevron-down"></i>
            </button>
          </div>
        </div>
      </div>
      <div id="tab-info-meta-2" className="tab-content hidden">
        <div className="product-readmore" data-height="300">
          <div className="prose text-base leading-relaxed w-full max-w-full content">
            <page-content data-page="chinh-sach-van-chuyen" data-defer="true">
              <div className="content"></div>
            </page-content>
          </div>
          <div className="readmore-btn-wrapper hidden">
            <button className="readmore-btn-ghost">
              <span className="btn-text">
                Xem thêm
              </span>
              {" "}
              <i className="icon fa-solid fa-chevron-down"></i>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

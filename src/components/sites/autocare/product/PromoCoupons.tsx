"use client";
export function PromoCoupons() {
  return (
    <>
      <div className="promo-box md:col-start-1 min-h-0 min-w-0 relative mb-6 ">
        <promo-box className="promo-box-group rounded-md">
          <div className="promo-box__header flex items-center gap-1 px-5 py-1.5">
            <i className="icon fa-solid fa-gift"></i>
            <div className="promo-box__header-title">
              Quà tặng khuyến mãi
            </div>
          </div>
          <div className="promo-box__body px-5 bg-background p-3 flex lg:grid grid-cols-1 gap-1 flex-col">
            <div className="promo-box__body-item">
              Nhập mã{" "}
              <strong>
                EGANY
              </strong>
              {" "}thêm 5% đơn hàng {"[coupon=\"EGANY\"]"}
            </div>
            <div className="promo-box__body-item">
              Miễn phí Ship cho đơn hàng từ 300.000đ
            </div>
            <div className="promo-box__body-item">
              Đổi trả trong 30 ngày nếu sản phẩm lỗi bất kì
            </div>
          </div>
        </promo-box>
      </div>
      <div className="coupon-box md:col-start-1 min-h-0 min-w-0 relative mb-4">
        <div className="coupon-group">
          <div className="coupon-group-header text-neutral-400">
            Mã giảm giá
          </div>
          <div className="coupon-group-strip">
            <div className="coupon-group-list">
              <coupon-item className="coupon-group-item-wrap">
                <div className="coupon-group-item js-coupon-expiry cursor-pointer flex gap-2 items-center px-3 py-2 rounded-lg text-[#FF9D02] bg-relative" data-portal="#coupon-modal" data-expired-date="31/12/2026-23:59">
                  <i className="icon fa-solid fa-ticket"></i>
                  <div className="coupon-group-item__code font-semibold">
                    SALE15
                  </div>
                  <span className="coupon-title hidden">
                    Giảm 15%
                  </span>
                  <span className="coupon-ticket__desc hidden">
                    Đơn từ 1 triệu · tối đa 150K
                  </span>
                  <span className="coupon-expiry hidden"></span>
                  <div className="coupon-item__rules hidden">
                    {"Áp dụng cho dịch vụ & phụ kiện chăm xe\\nKhông áp dụng sản phẩm đang sale\\nMỗi khách dùng 1 lần"}
                  </div>
                  <copy-button className="hidden" onClick={(e) => e.stopPropagation()}>
                    <input type="hidden" value="SALE15" />
                    <button type="button" className="copy-button btn">
                      <span>
                        Sao chép
                      </span>
                    </button>
                  </copy-button>
                </div>
              </coupon-item>
              {" "}
              <coupon-item className="coupon-group-item-wrap">
                <div className="coupon-group-item js-coupon-expiry cursor-pointer flex gap-2 items-center px-3 py-2 rounded-lg text-[#FF9D02] bg-relative" data-portal="#coupon-modal" data-expired-date="30/09/2026-23:59">
                  <i className="icon fa-solid fa-ticket"></i>
                  <div className="coupon-group-item__code font-semibold">
                    SALE10
                  </div>
                  <span className="coupon-title hidden">
                    Giảm 10%
                  </span>
                  <span className="coupon-ticket__desc hidden">
                    Đơn từ 500K · tối đa 100K
                  </span>
                  <span className="coupon-expiry hidden"></span>
                  <div className="coupon-item__rules hidden">
                    Áp dụng toàn bộ sản phẩm
                    <br />
                    {" "}Không cộng gộp với mã khác
                  </div>
                  <copy-button className="hidden" onClick={(e) => e.stopPropagation()}>
                    <input type="hidden" value="SALE10" />
                    <button type="button" className="copy-button btn">
                      <span>
                        Sao chép
                      </span>
                    </button>
                  </copy-button>
                </div>
              </coupon-item>
              {" "}
              <coupon-item className="coupon-group-item-wrap">
                <div className="coupon-group-item js-coupon-expiry cursor-pointer flex gap-2 items-center px-3 py-2 rounded-lg text-[#FF9D02] bg-relative" data-portal="#coupon-modal" data-expired-date="31/12/2026-23:59">
                  <i className="icon fa-solid fa-ticket"></i>
                  <div className="coupon-group-item__code font-semibold">
                    FREESHIP
                  </div>
                  <span className="coupon-title hidden">
                    Miễn phí vận chuyển
                  </span>
                  <span className="coupon-ticket__desc hidden">
                    Đơn từ 1 triệu · toàn quốc
                  </span>
                  <span className="coupon-expiry hidden"></span>
                  <div className="coupon-item__rules hidden">
                    Áp dụng mọi tỉnh thành
                    <br />
                    {" "}Không áp dụng đơn giao hoả tốc
                  </div>
                  <copy-button className="hidden" onClick={(e) => e.stopPropagation()}>
                    <input type="hidden" value="FREESHIP" />
                    <button type="button" className="copy-button btn">
                      <span>
                        Sao chép
                      </span>
                    </button>
                  </copy-button>
                </div>
              </coupon-item>
            </div>
            <portal-opener className="coupon-group-more">
              <div className="px-3 py-2 cursor-pointer rounded-lg text-[#FF9D02] bg-relative" data-portal="#coupon-drawer" title="Xem tất cả mã giảm giá">
                <i className="icon fa-solid fa-chevron-right"></i>
              </div>
            </portal-opener>
          </div>
        </div>
      </div>
    </>
  );
}

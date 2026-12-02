"use client";
import type { CSSProperties } from "react";

export function BookingPortal({ token }: { token: string }) {
  return (
    <>
      <booking-portal className="portal portal--modal booking-portal" id="booking-portal" style={{ "--dialog-index": "3500" } as CSSProperties} data-type="modal" data-branch-source="sheet" data-spreadsheet="https://docs.google.com/spreadsheets/d/1MqjffQFjSVm0rjs2-mbloYHEFiSKoR62MAGjyysGmKY/edit?usp=sharing" data-service-type="" data-animation="fade-in">
        <dialog className="portal-dialog">
          <div className="flex items-center justify-center w-full h-full p-4">
            <div className="portal-overlay"></div>
            <div className="booking-card relative z-10 animation bg-background rounded-lg w-full max-w-[90rem] max-h-[92vh] overflow-y-auto md:overflow-hidden grid grid-cols-1 md:grid-cols-2">
              <div className="booking-close-anchor" style={{ position: "sticky", top: "0", height: "0", gridColumn: "1/-1", zIndex: "20" }}>
                <button type="button" id="PortalClose-booking-portal" className="booking-close portal-close-button absolute top-4 right-4 w-[3.2rem] h-[3.2rem] rounded-full border border-neutral-100 flex items-center justify-center active:scale-95 transition-transform hover:rotate-90 z-10">
                  <i className="icon fa-solid fa-xmark"></i>
                </button>
              </div>
              <div className="booking-panel-image relative hidden md:flex flex-col overflow-hidden">
                <div className="booking-panel-photo relative overflow-hidden">
                  <img className="booking-panel-photo-img" src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/booking_hero_detailing.webp" alt="Đặt lịch dịch vụ" loading="lazy" width={1600} height={1067} />
                </div>
                <div className="booking-panel-content flex-1 overflow-y-auto p-6 md:p-8">
                  <h3 className="booking-usp-title text-h3 font-bold">
                    Vì sao chọn chúng tôi?
                  </h3>
                  <div className="booking-usp-list">
                    <div className="booking-usp-item flex items-start gap-3">
                      <span className="booking-usp-icon">
                        <i className="fa-regular fa-user" style={{ fontSize: "48px" }} aria-label="Kỹ thuật viên chuyên nghiệp" role="img"></i>
                      </span>
                      <div>
                        <p className="booking-usp-item-title font-semibold">
                          Kỹ thuật viên chuyên nghiệp
                        </p>
                        <p className="booking-usp-item-desc text-sm opacity-70">
                          Được đào tạo bài bản, giàu kinh nghiệm.
                        </p>
                      </div>
                    </div>
                    <div className="booking-usp-item flex items-start gap-3">
                      <span className="booking-usp-icon">
                        <i className="fa-solid fa-shield-halved" style={{ fontSize: "48px" }} aria-label="Sản phẩm chính hãng" role="img"></i>
                      </span>
                      <div>
                        <p className="booking-usp-item-title font-semibold">
                          Sản phẩm chính hãng
                        </p>
                        <p className="booking-usp-item-desc text-sm opacity-70">
                          {"Dung dịch & trang thiết bị cao cấp."}
                        </p>
                      </div>
                    </div>
                    <div className="booking-usp-item flex items-start gap-3">
                      <span className="booking-usp-icon">
                        <i className="fa-solid fa-arrows-rotate" style={{ fontSize: "48px" }} aria-label="Quy trình chuẩn quốc tế" role="img"></i>
                      </span>
                      <div>
                        <p className="booking-usp-item-title font-semibold">
                          Quy trình chuẩn quốc tế
                        </p>
                        <p className="booking-usp-item-desc text-sm opacity-70">
                          {"Đảm bảo chất lượng & an toàn tuyệt đối."}
                        </p>
                      </div>
                    </div>
                    <div className="booking-usp-item flex items-start gap-3">
                      <span className="booking-usp-icon">
                        <i className="fa-solid fa-shield-halved" style={{ fontSize: "48px" }} aria-label="Bảo hành dài hạn" role="img"></i>
                      </span>
                      <div>
                        <p className="booking-usp-item-title font-semibold">
                          Bảo hành dài hạn
                        </p>
                        <p className="booking-usp-item-desc text-sm opacity-70">
                          An tâm sử dụng dịch vụ.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="booking-support-card">
                    <p className="booking-support-label text-xs opacity-60">
                      Cần hỗ trợ?
                    </p>
                    <div className="booking-contacts booking-contacts--panel flex flex-wrap items-center gap-4">
                      <a href="tel:0859571638" className="booking-contact booking-support-phone inline-flex items-center gap-2 font-semibold">
                        <i className="icon fa-solid fa-phone"></i>
                        0859.571.638
                      </a>
                      <a href="https://zalo.me/0859571638" target="_blank" rel="noopener" className="booking-contact inline-flex items-center gap-1 font-medium">
                        Chat Zalo
                      </a>
                    </div>
                    <p className="booking-support-hours text-sm opacity-70">
                      Thời gian làm việc: 08:00 - 20:00
                    </p>
                  </div>
                </div>
              </div>
              <div className="booking-panel-form p-4 md:p-8 overflow-y-auto">
                <div className="booking-head mb-4 pr-8">
                  <h3 className="booking-title text-h5 font-semibold">
                    Đặt lịch dịch vụ
                  </h3>
                  <p className="booking-subtitle text-sm text-neutral-300 mt-1">
                    Để lại thông tin, chúng tôi gọi xác nhận trong 15 phút.
                  </p>
                </div>
                <div className="booking-context mb-4" hidden></div>
                <form method="post" action="/postcontact" id="contact" acceptCharset="UTF-8">
                  <input name="FormType" type="hidden" value="contact" />
                  <input name="utf8" type="hidden" value="true" />
                  <input type="hidden" id={`Token-${token}`} name="Token" />
                  <div className="booking-group booking-group--service">
                    <p className="booking-group-heading">
                      <span className="booking-group-num">
                        1
                      </span>
                      Chọn dịch vụ
                    </p>
                    <fieldset className="form-group mb-3">
                      <div className="booking-service-grid flex flex-nowrap gap-3 overflow-x-auto">
                        <button type="button" className="booking-service-option" data-value="Rửa Xe Detailing Ngoại Thất" aria-pressed="false">
                          <span className="booking-service-icon">
                            <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/products/rua-xe-detailing-1.webp" alt="Rửa Xe Detailing Ngoại Thất" loading="lazy" width={120} height={120} />
                            {" "}
                          </span>
                          {" "}
                          <span className="booking-service-label">
                            Rửa Xe Detailing Ngoại Thất
                          </span>
                        </button>
                        <button type="button" className="booking-service-option" data-value="Khử Mùi & Diệt Khuẩn Ozone" aria-pressed="false">
                          <span className="booking-service-icon">
                            <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/products/khu-mui-diet-khuan-ozone-1.webp" alt="Khử Mùi & Diệt Khuẩn Ozone" loading="lazy" width={120} height={120} />
                            {" "}
                          </span>
                          {" "}
                          <span className="booking-service-label">
                            {"Khử Mùi & Diệt Khuẩn Ozone"}
                          </span>
                        </button>
                        <button type="button" className="booking-service-option" data-value="Detailing Nội Thất Cao Cấp" aria-pressed="false">
                          <span className="booking-service-icon">
                            <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/products/detailing-noi-that-cao-cap-1.webp" alt="Detailing Nội Thất Cao Cấp" loading="lazy" width={120} height={120} />
                            {" "}
                          </span>
                          {" "}
                          <span className="booking-service-label">
                            Detailing Nội Thất Cao Cấp
                          </span>
                        </button>
                        <button type="button" className="booking-service-option" data-value="Đánh Bóng Phục Hồi Sơn" aria-pressed="false">
                          <span className="booking-service-icon">
                            <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/products/danh-bong-phuc-hoi-son-1.webp" alt="Đánh Bóng Phục Hồi Sơn" loading="lazy" width={120} height={120} />
                            {" "}
                          </span>
                          {" "}
                          <span className="booking-service-label">
                            Đánh Bóng Phục Hồi Sơn
                          </span>
                        </button>
                        <button type="button" className="booking-service-option" data-value="Dán Phim Cách Nhiệt" aria-pressed="false">
                          <span className="booking-service-icon">
                            <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/products/dan-phim-cach-nhiet-1.webp" alt="Dán Phim Cách Nhiệt" loading="lazy" width={120} height={120} />
                            {" "}
                          </span>
                          {" "}
                          <span className="booking-service-label">
                            Dán Phim Cách Nhiệt
                          </span>
                        </button>
                        <button type="button" className="booking-service-option" data-value="EV Clean & Refresh" aria-pressed="false">
                          <span className="booking-service-icon">
                            <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/products/ev-clean-refresh-1.webp" alt="EV Clean & Refresh" loading="lazy" width={120} height={120} />
                            {" "}
                          </span>
                          {" "}
                          <span className="booking-service-label">
                            {"EV Clean & Refresh"}
                          </span>
                        </button>
                        <button type="button" className="booking-service-option" data-value="Dán PPF Nhập Khẩu" aria-pressed="false">
                          <span className="booking-service-icon">
                            <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/products/dan-ppf-nhap-khau-1.webp" alt="Dán PPF Nhập Khẩu" loading="lazy" width={120} height={120} />
                            {" "}
                          </span>
                          {" "}
                          <span className="booking-service-label">
                            Dán PPF Nhập Khẩu
                          </span>
                        </button>
                        <button type="button" className="booking-service-option" data-value="Phủ Ceramic Cao Cấp 9H" aria-pressed="false">
                          <span className="booking-service-icon">
                            <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/products/phu-ceramic-cao-cap-1.webp" alt="Phủ Ceramic Cao Cấp 9H" loading="lazy" width={120} height={120} />
                            {" "}
                          </span>
                          {" "}
                          <span className="booking-service-label">
                            Phủ Ceramic Cao Cấp 9H
                          </span>
                        </button>
                      </div>
                    </fieldset>
                  </div>
                  <div className="booking-group booking-group--variant" data-booking-variant-group="" hidden>
                    <p className="booking-group-heading">
                      <span className="booking-group-num">
                        2
                      </span>
                      {"Cỡ xe & giá"}
                    </p>
                    <fieldset className="form-group mb-3">
                      <div className="booking-variant-list" data-booking-variants="" hidden></div>
                      <p className="booking-price" data-booking-price="" hidden></p>
                    </fieldset>
                  </div>
                  <input type="hidden" name="booking_service" value="" />
                  <input type="hidden" name="booking_variant" value="" />
                  <input type="hidden" name="booking_price" value="" />
                  <div className="booking-group">
                    <p className="booking-group-heading">
                      <span className="booking-group-num">
                        2
                      </span>
                      Nhập thông tin khách hàng
                    </p>
                    <div className="booking-grid grid grid-cols-1 gap-3">
                      <fieldset className="form-group">
                        <label className="booking-label text-sm font-medium">
                          Họ tên *
                        </label>
                        {" "}
                        <input placeholder="Họ và tên" type="text" className="form-input" required defaultValue="" onInvalid={(e) => e.currentTarget.setCustomValidity("Vui lòng nhập họ tên của bạn")} onInput={(e) => e.currentTarget.setCustomValidity("")} name="contact[Name]" />
                      </fieldset>
                      <fieldset className="form-group">
                        <label className="booking-label text-sm font-medium">
                          Email
                        </label>
                        {" "}
                        <input placeholder="nad.duyna@gmail.com" type="email" className="form-input" name="contact[email]" defaultValue="" />
                      </fieldset>
                      <fieldset className="form-group">
                        <label className="booking-label text-sm font-medium">
                          Số điện thoại *
                        </label>
                        {" "}
                        <input placeholder="Số điện thoại" type="text" className="form-input" required pattern={"\\d+"} onInvalid={(e) => e.currentTarget.setCustomValidity("Vui lòng nhập số điện thoại hợp lệ (chỉ gồm chữ số)")} onInput={(e) => e.currentTarget.setCustomValidity("")} name="contact[Phone]" defaultValue="" />
                      </fieldset>
                      <fieldset className="form-group booking-branch-field">
                        <label className="booking-label text-sm font-medium">
                          Chi nhánh
                        </label>
                        {" "}
                        <select className="form-input booking-branch-select" name="booking_branch">
                          <option value="">
                            -- Chọn chi nhánh --
                          </option>
                        </select>
                        {" "}
                        <button type="button" className="booking-nearest-trigger btn btn--secondary inline-flex items-center justify-center gap-2" data-booking-nearest="">
                          <span aria-hidden="true">
                            📍
                          </span>
                          Tìm showroom gần bạn
                        </button>
                        <p className="booking-nearest-status text-sm" data-booking-nearest-status="" aria-live="polite" hidden></p>
                        <div className="booking-nearest-list" data-booking-nearest-list="" hidden></div>
                      </fieldset>
                    </div>
                  </div>
                  <div className="booking-group">
                    <p className="booking-group-heading">
                      <span className="booking-group-num">
                        3
                      </span>
                      Chọn thời gian
                    </p>
                    <div className="booking-grid grid grid-cols-1 gap-3">
                      <fieldset className="form-group">
                        <label className="booking-label text-sm font-medium">
                          Ngày hẹn
                        </label>
                        <div className="booking-date-field relative">
                          <i className="icon fa-regular fa-calendar booking-date-icon"></i>
                          {" "}
                          <input type="date" className="form-input booking-date-input" name="booking_date" />
                        </div>
                      </fieldset>
                      <fieldset className="form-group">
                        <label className="booking-label text-sm font-medium">
                          Khung giờ
                        </label>
                        {" "}
                        <select className="form-input" name="booking_time">
                          <option value="">
                            -- Chọn khung giờ --
                          </option>
                          <option value="08:00 - 10:00">
                            08:00 - 10:00
                          </option>
                          <option value="10:00 - 12:00">
                            10:00 - 12:00
                          </option>
                          <option value="13:30 - 15:30">
                            13:30 - 15:30
                          </option>
                          <option value="15:30 - 17:30">
                            15:30 - 17:30
                          </option>
                        </select>
                      </fieldset>
                    </div>
                  </div>
                  <fieldset className="form-group mt-3">
                    <label className="booking-label text-sm font-medium">
                      Ghi chú (tuỳ chọn)
                    </label>
                    {" "}
                    <textarea placeholder="Tình trạng xe, yêu cầu thêm..." name="booking_note" className="form-textarea" rows={2} />
                  </fieldset>
                  <textarea name="contact[body]" className="booking-body-hidden" hidden />
                  {" "}
                  <button type="submit" className="btn btn--primary btn--large font-semibold w-full mt-4 inline-flex justify-center items-center gap-2">
                    <i className="icon fa-regular fa-calendar"></i>
                    Gửi yêu cầu đặt lịch
                  </button>
                </form>
                <div className="booking-contacts md:hidden flex flex-wrap items-center justify-center gap-4 mt-4 pt-4 border-t border-neutral-50 text-sm">
                  <a href="tel:0859571638" className="booking-contact inline-flex items-center gap-1 font-medium">
                    <i className="icon fa-solid fa-phone"></i>
                    0859.571.638
                  </a>
                  <a href="https://zalo.me/0859571638" target="_blank" rel="noopener" className="booking-contact inline-flex items-center gap-1 font-medium">
                    Chat Zalo
                  </a>
                </div>
              </div>
            </div>
          </div>
        </dialog>
      </booking-portal>
    </>
  );
}

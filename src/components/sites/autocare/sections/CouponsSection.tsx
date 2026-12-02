"use client";
import type { CSSProperties } from "react";

export function CouponsSection() {
  return (
    <>
      <section className="section section-coupons" style={{ "--section-padding": "0", "--section-margin": "64px 0 64px", "--section-padding-mb": "0", "--section-margin-mb": "30px 0 30px" } as CSSProperties}>
        <div className="container ">
          <div className="section-card">
            <div className="heading-bar text-left">
              <h2 className=" heading w-auto ">
                Mã ưu đãi{" "}
                <span>
                  dành cho bạn
                </span>
              </h2>
              <p className="heading-subtitle">
                Áp dụng ngay khi thanh toán, cập nhật liên tục theo tuần.
              </p>
            </div>
            <carousel-slider>
              <div className="embla relative w-full" style={{ "--coupon-items-per-row": "4" } as CSSProperties}>
                <div className="embla__viewport">
                  <div className="embla__container max-w-max h-auto py-4 [&>div]:pl-2 [&>div]:w-[80%] md:[&>div]:w-1/2 xl:[&>div]:w-1/3">
                    <div className="embla__slide grow-0 shrink-0 w-full md:w-[40%] px-3">
                      <coupon-item>
                        <div className="coupon-item cursor-pointer" data-portal="#coupon-modal">
                          <div className="coupon-ticket js-coupon-expiry" data-expired-date="31/12/2026-23:59">
                            <div className="coupon-ticket__top">
                              <div className="coupon-ticket__icon" aria-hidden="true">
                                <i className="fa-solid fa-gift coupon-ticket__icon-svg" style={{ display: "block", fontSize: "24px" }} aria-hidden="true"></i>
                              </div>
                              <span className="coupon-ticket__info" aria-hidden="true">
                                <i className="fa-solid fa-circle-info" style={{ fontSize: "12px" }} aria-hidden="true"></i>
                              </span>
                            </div>
                            <div className="coupon-ticket__body">
                              <p className="coupon-ticket__title coupon-title">
                                Giảm 15%
                              </p>
                              <p className="coupon-ticket__desc">
                                Đơn từ 1 triệu · tối đa 150K
                              </p>
                              <p className="coupon-ticket__meta">
                                HSD: 31/12/2026 23:59
                                <span className="coupon-expiry"></span>
                              </p>
                            </div>
                            <div className="coupon-ticket__divider" aria-hidden="true">
                              <span className="coupon-ticket__notch coupon-ticket__notch--left"></span>
                              <span className="coupon-ticket__notch coupon-ticket__notch--right"></span>
                            </div>
                            <div className="coupon-ticket__footer">
                              <div className="coupon-ticket__code">
                                <i className="fa-solid fa-tag" style={{ fontSize: "14px" }} aria-hidden="true"></i>
                                {" "}
                                <span>
                                  SALE15
                                </span>
                              </div>
                              <copy-button data-copied-text="Đã sao chép!" onClick={(e) => e.stopPropagation()}>
                                <input type="hidden" value="SALE15" />
                                <button type="button" className="coupon-ticket__copy-btn copy-button btn">
                                  <span>
                                    Copy
                                  </span>
                                </button>
                              </copy-button>
                            </div>
                            <div className="coupon-item__rules hidden">
                              {"Áp dụng cho dịch vụ & phụ kiện chăm xe\\nKhông áp dụng sản phẩm đang sale\\nMỗi khách dùng 1 lần"}
                            </div>
                          </div>
                        </div>
                      </coupon-item>
                    </div>
                    <div className="embla__slide grow-0 shrink-0 w-full md:w-[40%] px-3">
                      <coupon-item>
                        <div className="coupon-item cursor-pointer" data-portal="#coupon-modal">
                          <div className="coupon-ticket js-coupon-expiry" data-expired-date="30/09/2026-23:59">
                            <div className="coupon-ticket__top">
                              <div className="coupon-ticket__icon" aria-hidden="true">
                                <i className="fa-solid fa-gift coupon-ticket__icon-svg" style={{ display: "block", fontSize: "24px" }} aria-hidden="true"></i>
                              </div>
                              <span className="coupon-ticket__info" aria-hidden="true">
                                <i className="fa-solid fa-circle-info" style={{ fontSize: "12px" }} aria-hidden="true"></i>
                              </span>
                            </div>
                            <div className="coupon-ticket__body">
                              <p className="coupon-ticket__title coupon-title">
                                Giảm 10%
                              </p>
                              <p className="coupon-ticket__desc">
                                Đơn từ 500K · tối đa 100K
                              </p>
                              <p className="coupon-ticket__meta">
                                HSD: 30/09/2026 23:59
                                <span className="coupon-expiry"></span>
                              </p>
                            </div>
                            <div className="coupon-ticket__divider" aria-hidden="true">
                              <span className="coupon-ticket__notch coupon-ticket__notch--left"></span>
                              <span className="coupon-ticket__notch coupon-ticket__notch--right"></span>
                            </div>
                            <div className="coupon-ticket__footer">
                              <div className="coupon-ticket__code">
                                <i className="fa-solid fa-tag" style={{ fontSize: "14px" }} aria-hidden="true"></i>
                                {" "}
                                <span>
                                  SALE10
                                </span>
                              </div>
                              <copy-button data-copied-text="Đã sao chép!" onClick={(e) => e.stopPropagation()}>
                                <input type="hidden" value="SALE10" />
                                <button type="button" className="coupon-ticket__copy-btn copy-button btn">
                                  <span>
                                    Copy
                                  </span>
                                </button>
                              </copy-button>
                            </div>
                            <div className="coupon-item__rules hidden">
                              Áp dụng toàn bộ sản phẩm
                              <br />
                              {" "}Không cộng gộp với mã khác
                            </div>
                          </div>
                        </div>
                      </coupon-item>
                    </div>
                    <div className="embla__slide grow-0 shrink-0 w-full md:w-[40%] px-3">
                      <coupon-item>
                        <div className="coupon-item cursor-pointer" data-portal="#coupon-modal">
                          <div className="coupon-ticket js-coupon-expiry" data-expired-date="31/12/2026-23:59">
                            <div className="coupon-ticket__top">
                              <div className="coupon-ticket__icon" aria-hidden="true">
                                <i className="fa-solid fa-gift coupon-ticket__icon-svg" style={{ display: "block", fontSize: "24px" }} aria-hidden="true"></i>
                              </div>
                              <span className="coupon-ticket__info" aria-hidden="true">
                                <i className="fa-solid fa-circle-info" style={{ fontSize: "12px" }} aria-hidden="true"></i>
                              </span>
                            </div>
                            <div className="coupon-ticket__body">
                              <p className="coupon-ticket__title coupon-title">
                                Miễn phí vận chuyển
                              </p>
                              <p className="coupon-ticket__desc">
                                Đơn từ 1 triệu · toàn quốc
                              </p>
                              <p className="coupon-ticket__meta">
                                HSD: 31/12/2026 23:59
                                <span className="coupon-expiry"></span>
                              </p>
                            </div>
                            <div className="coupon-ticket__divider" aria-hidden="true">
                              <span className="coupon-ticket__notch coupon-ticket__notch--left"></span>
                              <span className="coupon-ticket__notch coupon-ticket__notch--right"></span>
                            </div>
                            <div className="coupon-ticket__footer">
                              <div className="coupon-ticket__code">
                                <i className="fa-solid fa-tag" style={{ fontSize: "14px" }} aria-hidden="true"></i>
                                {" "}
                                <span>
                                  FREESHIP
                                </span>
                              </div>
                              <copy-button data-copied-text="Đã sao chép!" onClick={(e) => e.stopPropagation()}>
                                <input type="hidden" value="FREESHIP" />
                                <button type="button" className="coupon-ticket__copy-btn copy-button btn">
                                  <span>
                                    Copy
                                  </span>
                                </button>
                              </copy-button>
                            </div>
                            <div className="coupon-item__rules hidden">
                              Áp dụng mọi tỉnh thành
                              <br />
                              {" "}Không áp dụng đơn giao hoả tốc
                            </div>
                          </div>
                        </div>
                      </coupon-item>
                    </div>
                    <div className="embla__slide grow-0 shrink-0 w-full md:w-[40%] px-3">
                      <coupon-item>
                        <div className="coupon-item cursor-pointer" data-portal="#coupon-modal">
                          <div className="coupon-ticket js-coupon-expiry" data-expired-date="31/12/2026-23:59">
                            <div className="coupon-ticket__top">
                              <div className="coupon-ticket__icon" aria-hidden="true">
                                <i className="fa-solid fa-gift coupon-ticket__icon-svg" style={{ display: "block", fontSize: "24px" }} aria-hidden="true"></i>
                              </div>
                              <span className="coupon-ticket__info" aria-hidden="true">
                                <i className="fa-solid fa-circle-info" style={{ fontSize: "12px" }} aria-hidden="true"></i>
                              </span>
                            </div>
                            <div className="coupon-ticket__body">
                              <p className="coupon-ticket__title coupon-title">
                                Freeship nội thành HCM
                              </p>
                              <p className="coupon-ticket__desc">
                                Đơn từ 500K · giao trong 24h
                              </p>
                              <p className="coupon-ticket__meta">
                                HSD: 31/12/2026 23:59
                                <span className="coupon-expiry"></span>
                              </p>
                            </div>
                            <div className="coupon-ticket__divider" aria-hidden="true">
                              <span className="coupon-ticket__notch coupon-ticket__notch--left"></span>
                              <span className="coupon-ticket__notch coupon-ticket__notch--right"></span>
                            </div>
                            <div className="coupon-ticket__footer">
                              <div className="coupon-ticket__code">
                                <i className="fa-solid fa-tag" style={{ fontSize: "14px" }} aria-hidden="true"></i>
                                {" "}
                                <span>
                                  SHIPHCM
                                </span>
                              </div>
                              <copy-button data-copied-text="Đã sao chép!" onClick={(e) => e.stopPropagation()}>
                                <input type="hidden" value="SHIPHCM" />
                                <button type="button" className="coupon-ticket__copy-btn copy-button btn">
                                  <span>
                                    Copy
                                  </span>
                                </button>
                              </copy-button>
                            </div>
                            <div className="coupon-item__rules hidden">
                              Chỉ áp dụng các quận nội thành
                              <br />
                              {" "}Đặt trước 17h giao trong ngày
                            </div>
                          </div>
                        </div>
                      </coupon-item>
                    </div>
                    <div className="embla__slide grow-0 shrink-0 w-full md:w-[40%] px-3">
                      <coupon-item>
                        <div className="coupon-item cursor-pointer" data-portal="#coupon-modal">
                          <div className="coupon-ticket js-coupon-expiry" data-expired-date="30/11/2026-23:59">
                            <div className="coupon-ticket__top">
                              <div className="coupon-ticket__icon" aria-hidden="true">
                                <i className="fa-solid fa-gift coupon-ticket__icon-svg" style={{ display: "block", fontSize: "24px" }} aria-hidden="true"></i>
                              </div>
                              <span className="coupon-ticket__info" aria-hidden="true">
                                <i className="fa-solid fa-circle-info" style={{ fontSize: "12px" }} aria-hidden="true"></i>
                              </span>
                            </div>
                            <div className="coupon-ticket__body">
                              <p className="coupon-ticket__title coupon-title">
                                Giảm 200K
                              </p>
                              <p className="coupon-ticket__desc">
                                Đơn dịch vụ từ 2 triệu
                              </p>
                              <p className="coupon-ticket__meta">
                                HSD: 30/11/2026 23:59
                                <span className="coupon-expiry"></span>
                              </p>
                            </div>
                            <div className="coupon-ticket__divider" aria-hidden="true">
                              <span className="coupon-ticket__notch coupon-ticket__notch--left"></span>
                              <span className="coupon-ticket__notch coupon-ticket__notch--right"></span>
                            </div>
                            <div className="coupon-ticket__footer">
                              <div className="coupon-ticket__code">
                                <i className="fa-solid fa-tag" style={{ fontSize: "14px" }} aria-hidden="true"></i>
                                {" "}
                                <span>
                                  DETAIL200
                                </span>
                              </div>
                              <copy-button data-copied-text="Đã sao chép!" onClick={(e) => e.stopPropagation()}>
                                <input type="hidden" value="DETAIL200" />
                                <button type="button" className="coupon-ticket__copy-btn copy-button btn">
                                  <span>
                                    Copy
                                  </span>
                                </button>
                              </copy-button>
                            </div>
                            <div className="coupon-item__rules hidden">
                              Chỉ áp dụng gói dịch vụ cao cấp\nKhông áp dụng dịch vụ lẻ
                            </div>
                          </div>
                        </div>
                      </coupon-item>
                    </div>
                    <div className="embla__slide grow-0 shrink-0 w-full md:w-[40%] px-3">
                      <coupon-item>
                        <div className="coupon-item cursor-pointer" data-portal="#coupon-modal">
                          <div className="coupon-ticket js-coupon-expiry" data-expired-date="31/08/2026-23:59">
                            <div className="coupon-ticket__top">
                              <div className="coupon-ticket__icon" aria-hidden="true">
                                <i className="fa-solid fa-gift coupon-ticket__icon-svg" style={{ display: "block", fontSize: "24px" }} aria-hidden="true"></i>
                              </div>
                              <span className="coupon-ticket__info" aria-hidden="true">
                                <i className="fa-solid fa-circle-info" style={{ fontSize: "12px" }} aria-hidden="true"></i>
                              </span>
                            </div>
                            <div className="coupon-ticket__body">
                              <p className="coupon-ticket__title coupon-title">
                                Giảm 5% cho khách mới
                              </p>
                              <p className="coupon-ticket__desc">
                                Cho đơn hàng đầu tiên
                              </p>
                              <p className="coupon-ticket__meta">
                                HSD: 31/08/2026 23:59
                                <span className="coupon-expiry"></span>
                              </p>
                            </div>
                            <div className="coupon-ticket__divider" aria-hidden="true">
                              <span className="coupon-ticket__notch coupon-ticket__notch--left"></span>
                              <span className="coupon-ticket__notch coupon-ticket__notch--right"></span>
                            </div>
                            <div className="coupon-ticket__footer">
                              <div className="coupon-ticket__code">
                                <i className="fa-solid fa-tag" style={{ fontSize: "14px" }} aria-hidden="true"></i>
                                {" "}
                                <span>
                                  NEWBIE5
                                </span>
                              </div>
                              <copy-button data-copied-text="Đã sao chép!" onClick={(e) => e.stopPropagation()}>
                                <input type="hidden" value="NEWBIE5" />
                                <button type="button" className="coupon-ticket__copy-btn copy-button btn">
                                  <span>
                                    Copy
                                  </span>
                                </button>
                              </copy-button>
                            </div>
                            <div className="coupon-item__rules hidden">
                              Chỉ dành cho khách mua lần đầu
                              <br />
                              {" "}Không cộng gộp với mã khác
                            </div>
                          </div>
                        </div>
                      </coupon-item>
                    </div>
                  </div>
                  <div className="embla__dots mt-3 hidden"></div>
                  <div className="embla__buttons dnone md:block">
                    <button className="embla__button embla__button--prev" type="button">
                      <i className="icon fa-solid fa-chevron-left"></i>
                    </button>
                    {" "}
                    <button className="embla__button embla__button--next" type="button">
                      <i className="icon fa-solid fa-chevron-right"></i>
                    </button>
                  </div>
                </div>
              </div>
            </carousel-slider>
          </div>
        </div>
      </section>
    </>
  );
}

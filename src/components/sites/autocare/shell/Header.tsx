"use client";
import type { CSSProperties } from "react";

export function Header({ transparent = false }: { transparent?: boolean }) {
  return (
    <>
      <header className={`header relative flex items-center justify-center top-0 py-4-5 h-max ${transparent ? " header-has-transparent header-transparent" : ""}`}>
        <div className="container">
          <div className="header-wrapper items-center flex justify-between gap-3 lg:grid lg:gap-2 lg:grid-cols-[auto_60%_auto] flex-wrap">
            <div className="flex items-center gap-5">
              <div className="flex gap-2 xl:gap-6 items-center transition-all duration-150 ">
                <div className=" menu-opener lg:hidden ">
                  <portal-opener>
                    <button type="button" data-portal="#menu-drawer" className="hamburger-button inline-flex justify-center flex-col gap-1 w-[3.6rem] h-[3.6rem] h active:scale-95 transition-all duration-150" id="toggle-menu-mobile" aria-label="menu-button">
                      <span className="h-[2px] w-3 bg-[currentColor]"></span>
                      <span className="h-[2px] w-5 bg-[currentColor]"></span>
                      <span className="h-[2px] w-2 bg-[currentColor]"></span>
                    </button>
                  </portal-opener>
                </div>
                <a href="/" data-prefetch="" className="logo-wrapper mx-auto" title="EGA Autocare">
                  <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/logo.webp" alt="logo EGA Autocare" width={210} height={76} className="header-logo" />
                  {transparent && " "}
                  {transparent && <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/header_transparent_logo.webp" alt="logo EGA Autocare" width={210} height={76} className="dnone header-logo-transparent" />}
                </a>
              </div>
            </div>
            <div className="mx-auto header-nav dnone lg:block order-1 lg:order-none">
              <div className=" mx-auto md:px-5">
                <div className="navigation--horizontal dnone lg:flex items-center ">
                  <div className=" navigation-horizontal-wrapper overflow-hidden">
                    <nav>
                      <ul className="navigation-horizontal">
                        <li className="menu-item group ">
                          <a className="menu-item__link link-underline flex items-center gap-2 text-md font-semibold" title="Trang chủ" href="/" data-prefetch="/">
                            <span>
                              Trang chủ
                            </span>
                          </a>
                        </li>
                        <li className="menu-item group ">
                          <a className="menu-item__link link-underline flex items-center gap-2 text-md font-semibold" title="Dịch vụ chăm xe" href="/dich-vu" data-prefetch="/dich-vu">
                            <span>
                              Dịch vụ chăm xe
                            </span>
                            <i className="icon fa-solid fa-chevron-down" data-toggle-submenu=""></i>
                          </a>
                          <div className=" submenu mega-menu bg-white mega-menu--products ">
                            <div className="container flex gap-3">
                              <ul className="submenu__list w-full" style={{ "--megamenu-column": "3" } as CSSProperties}>
                                <li className="submenu__col">
                                  <span className="submenu__item submenu__item--main">
                                    <a className="link-underline " title="Thông tin chung" href="/dich-vu" data-prefetch="/dich-vu">
                                      Thông tin chung{" "}
                                    </a>
                                    {" "}
                                    <i className="icon fa-solid fa-chevron-right submenu__col-arrow" aria-hidden="true"></i>
                                  </span>
                                  <ul>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Tất cả dịch vụ chăm xe" href="/dich-vu" data-prefetch="/dich-vu">
                                        Tất cả dịch vụ chăm xe
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Bảng giá dịch vụ" href="/bang-gia" data-prefetch="/bang-gia">
                                        Bảng giá dịch vụ
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Hệ thống showroom" href="/pages/he-thong-cua-hang" target="_blank" data-prefetch="/pages/he-thong-cua-hang">
                                        Hệ thống showroom
                                      </a>
                                    </li>
                                  </ul>
                                </li>
                                <li className="submenu__col">
                                  <span className="submenu__item submenu__item--main">
                                    <a className="link-underline " title="Chăm sóc ngoại thất" href="/cham-soc-ngoai-that" data-prefetch="/cham-soc-ngoai-that">
                                      Chăm sóc ngoại thất{" "}
                                    </a>
                                    {" "}
                                    <i className="icon fa-solid fa-chevron-right submenu__col-arrow" aria-hidden="true"></i>
                                  </span>
                                  <ul>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Rửa Xe Detailing Ngoại Thất" href="/rua-xe-detailing" data-prefetch="/rua-xe-detailing">
                                        Rửa Xe Detailing Ngoại Thất
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Đánh Bóng Phục Hồi Sơn" href="/danh-bong-phuc-hoi-son" data-prefetch="/danh-bong-phuc-hoi-son">
                                        Đánh Bóng Phục Hồi Sơn
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Dán Phim Cách Nhiệt" href="/dan-phim-cach-nhiet" data-prefetch="/dan-phim-cach-nhiet">
                                        Dán Phim Cách Nhiệt
                                      </a>
                                    </li>
                                  </ul>
                                </li>
                                <li className="submenu__col">
                                  <span className="submenu__item submenu__item--main">
                                    <a className="link-underline " title="Bảo vệ sơn cao cấp" href="/bao-ve-son-cao-cap" data-prefetch="/bao-ve-son-cao-cap">
                                      Bảo vệ sơn cao cấp{" "}
                                    </a>
                                    {" "}
                                    <i className="icon fa-solid fa-chevron-right submenu__col-arrow" aria-hidden="true"></i>
                                  </span>
                                  <ul>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Dán PPF Nhập Khẩu" href="/dan-ppf-nhap-khau" data-prefetch="/dan-ppf-nhap-khau">
                                        Dán PPF Nhập Khẩu
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Phủ Ceramic Cao Cấp 9H" href="/phu-ceramic-cao-cap" data-prefetch="/phu-ceramic-cao-cap">
                                        Phủ Ceramic Cao Cấp 9H
                                      </a>
                                    </li>
                                  </ul>
                                </li>
                                <li className="submenu__col">
                                  <span className="submenu__item submenu__item--main">
                                    <a className="link-underline " title="Nội thất & Xe điện" href="/noi-that-xe-dien" data-prefetch="/noi-that-xe-dien">
                                      {"Nội thất & Xe điện"}{" "}
                                    </a>
                                    {" "}
                                    <i className="icon fa-solid fa-chevron-right submenu__col-arrow" aria-hidden="true"></i>
                                  </span>
                                  <ul>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Detailing Nội Thất Cao Cấp" href="/detailing-noi-that-cao-cap" data-prefetch="/detailing-noi-that-cao-cap">
                                        Detailing Nội Thất Cao Cấp
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Khử Mùi & Diệt Khuẩn Ozone" href="/khu-mui-diet-khuan-ozone" data-prefetch="/khu-mui-diet-khuan-ozone">
                                        {"Khử Mùi & Diệt Khuẩn Ozone"}
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="EV Clean & Refresh" href="/ev-clean-refresh" data-prefetch="/ev-clean-refresh">
                                        {"EV Clean & Refresh"}
                                      </a>
                                    </li>
                                  </ul>
                                </li>
                              </ul>
                              <related-products className="releated-products w-1/3 py-5" data-query="((id:89729706)OR         (id:89729710)OR         (id:89775880)OR         (id:89775885)OR         (id:89775882)OR         (id:89775883)OR         (id:89775879)OR         (id:89729714))" data-empty-content="Sản phẩm đang được cập nhật" data-limit="6" data-product-type="row" data-slide-group="2">
                                <div className="heading-bar ">
                                  <h2 className=" heading w-auto ">
                                    <a className="link" href="/dich-vu" title="Dịch vụ nổi bật">
                                      Dịch vụ nổi bật
                                    </a>
                                  </h2>
                                </div>
                                <carousel-slider className="megamenu-products-carousel">
                                  <div className="embla">
                                    <div className="embla__viewport">
                                      <div className="embla__container product-list h-inherit [&>div]:w-full [&>div]:shrink-0 ">
                                        <div className="skeleton__product-row__item bg-background border border-neutral-50 rounded-sm relative z-10 m-0 h-full grid grid-cols-[calc(2/4.72*100%)_1fr] ">
                                          <div className="skeleton__product-row__item__image aspect-square bg-neutral-50 animate-pulse "></div>
                                          <div className="skeleton__product-row__item__body p-2 md:p-4 space-y-2">
                                            <div className="skeleton__product-row__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
                                            <div className="skeleton__product-row__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="embla__nav flex items-center justify-center gap-3 mt-3">
                                      <button className="embla__button embla__button--prev" type="button" aria-label="Sản phẩm trước" onClick={(e) => e.stopPropagation()}>
                                        <i className="icon fa-solid fa-chevron-left"></i>
                                      </button>
                                      <div className="embla__dots"></div>
                                      <button className="embla__button embla__button--next" type="button" aria-label="Sản phẩm sau" onClick={(e) => e.stopPropagation()}>
                                        <i className="icon fa-solid fa-chevron-right"></i>
                                      </button>
                                    </div>
                                  </div>
                                </carousel-slider>
                              </related-products>
                            </div>
                          </div>
                        </li>
                        <li className="menu-item group ">
                          <a className="menu-item__link link-underline flex items-center gap-2 text-md font-semibold" title="Sản phẩm" href="/collections/all" data-prefetch="/collections/all">
                            <span>
                              Sản phẩm
                            </span>
                            <i className="icon fa-solid fa-chevron-down" data-toggle-submenu=""></i>
                          </a>
                          <div className=" submenu mega-menu bg-white mega-menu--products ">
                            <div className="container flex gap-3">
                              <ul className="submenu__list w-full" style={{ "--megamenu-column": "3" } as CSSProperties}>
                                <li className="submenu__col">
                                  <span className="submenu__item submenu__item--main">
                                    <a className="link-underline " title="Chăm sóc ngoại thất & bảo dưỡng" href="/cs-ngoai-that-bao-duong" data-prefetch="/cs-ngoai-that-bao-duong">
                                      {"Chăm sóc ngoại thất & bảo dưỡng"}{" "}
                                    </a>
                                    {" "}
                                    <i className="icon fa-solid fa-chevron-right submenu__col-arrow" aria-hidden="true"></i>
                                  </span>
                                  <ul>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Nước rửa xe" href="/nuoc-rua-xe" data-prefetch="/nuoc-rua-xe">
                                        Nước rửa xe
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Dung dịch tẩy rửa" href="/dung-dich-tay-rua" data-prefetch="/dung-dich-tay-rua">
                                        Dung dịch tẩy rửa
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Vệ sinh khoang máy" href="/ve-sinh-khoang-may" data-prefetch="/ve-sinh-khoang-may">
                                        Vệ sinh khoang máy
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Dầu nhớt động cơ" href="/dau-nhot-dong-co" data-prefetch="/dau-nhot-dong-co">
                                        Dầu nhớt động cơ
                                      </a>
                                    </li>
                                  </ul>
                                </li>
                                <li className="submenu__col">
                                  <span className="submenu__item submenu__item--main">
                                    <a className="link-underline " title="Bảo vệ & đánh bóng sơn xe" href="/bao-ve-danh-bong-son" data-prefetch="/bao-ve-danh-bong-son">
                                      {"Bảo vệ & đánh bóng sơn xe"}{" "}
                                    </a>
                                    {" "}
                                    <i className="icon fa-solid fa-chevron-right submenu__col-arrow" aria-hidden="true"></i>
                                  </span>
                                  <ul>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Sáp phủ & Bảo vệ sơn" href="/sap-phu-bao-ve-son" data-prefetch="/sap-phu-bao-ve-son">
                                        {"Sáp phủ & Bảo vệ sơn"}
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Đánh bóng & Hiệu chỉnh sơn" href="/danh-bong-hieu-chinh-son" data-prefetch="/danh-bong-hieu-chinh-son">
                                        {"Đánh bóng & Hiệu chỉnh sơn"}
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Chăm sóc kính xe" href="/cham-soc-kinh-xe" data-prefetch="/cham-soc-kinh-xe">
                                        Chăm sóc kính xe
                                      </a>
                                    </li>
                                  </ul>
                                </li>
                                <li className="submenu__col">
                                  <span className="submenu__item submenu__item--main">
                                    <a className="link-underline " title="Nội thất & hương thơm" href="/noi-that-huong-thom" data-prefetch="/noi-that-huong-thom">
                                      {"Nội thất & hương thơm"}{" "}
                                    </a>
                                    {" "}
                                    <i className="icon fa-solid fa-chevron-right submenu__col-arrow" aria-hidden="true"></i>
                                  </span>
                                  <ul>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Chăm sóc nội thất" href="/cham-soc-noi-that" data-prefetch="/cham-soc-noi-that">
                                        Chăm sóc nội thất
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Nước hoa & Khử mùi" href="/nuoc-hoa-khu-mui" data-prefetch="/nuoc-hoa-khu-mui">
                                        {"Nước hoa & Khử mùi"}
                                      </a>
                                    </li>
                                  </ul>
                                </li>
                                <li className="submenu__col">
                                  <span className="submenu__item submenu__item--main">
                                    <a className="link-underline " title="Thiết bị hỗ trợ điện tử" href="/thiet-bi-ho-tro-dien-tu" data-prefetch="/thiet-bi-ho-tro-dien-tu">
                                      Thiết bị hỗ trợ điện tử{" "}
                                    </a>
                                    {" "}
                                    <i className="icon fa-solid fa-chevron-right submenu__col-arrow" aria-hidden="true"></i>
                                  </span>
                                  <ul>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Máy hút bụi ô tô" href="/may-hut-bui-o-to" data-prefetch="/may-hut-bui-o-to">
                                        Máy hút bụi ô tô
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Máy lọc không khí ô tô" href="/may-loc-khong-khi-o-to" data-prefetch="/may-loc-khong-khi-o-to">
                                        Máy lọc không khí ô tô
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Camera hành trình" href="/camera-hanh-trinh" data-prefetch="/camera-hanh-trinh">
                                        Camera hành trình
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Thiết bị sạc" href="/thiet-bi-sac" data-prefetch="/thiet-bi-sac">
                                        Thiết bị sạc
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Bộ chuyển đổi sạc ô tô điện" href="/bo-chuyen-doi-sac-o-to-dien" data-prefetch="/bo-chuyen-doi-sac-o-to-dien">
                                        Bộ chuyển đổi sạc ô tô điện
                                      </a>
                                    </li>
                                  </ul>
                                </li>
                                <li className="submenu__col">
                                  <span className="submenu__item submenu__item--main">
                                    <a className="link-underline " title="An toàn & lốp xe" href="/an-toan-lop-xe" data-prefetch="/an-toan-lop-xe">
                                      {"An toàn & lốp xe"}{" "}
                                    </a>
                                    {" "}
                                    <i className="icon fa-solid fa-chevron-right submenu__col-arrow" aria-hidden="true"></i>
                                  </span>
                                  <ul>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Thiết bị giám sát & an toàn lốp" href="/thiet-bi-giam-sat-va-an-toan-lop" data-prefetch="/thiet-bi-giam-sat-va-an-toan-lop">
                                        {"Thiết bị giám sát & an toàn lốp"}
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Bơm lốp mini ô tô" href="/bom-lop-mini-o-to" data-prefetch="/bom-lop-mini-o-to">
                                        Bơm lốp mini ô tô
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Chăm sóc lốp & Vành" href="/cham-soc-lop-vanh" data-prefetch="/cham-soc-lop-vanh">
                                        {"Chăm sóc lốp & Vành"}
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Đệm hơi ghế sau ô tô chịu lực" href="/dem-hoi-ghe-sau-o-to-chiu-luc" data-prefetch="/dem-hoi-ghe-sau-o-to-chiu-luc">
                                        Đệm hơi ghế sau ô tô chịu lực
                                      </a>
                                    </li>
                                  </ul>
                                </li>
                                <li className="submenu__col">
                                  <span className="submenu__item submenu__item--main">
                                    <a className="link-underline " title="Phụ kiện & dụng cụ ngoại thất" href="/phu-kien-dung-cu-ngoai-that" data-prefetch="/phu-kien-dung-cu-ngoai-that">
                                      {"Phụ kiện & dụng cụ ngoại thất"}{" "}
                                    </a>
                                    {" "}
                                    <i className="icon fa-solid fa-chevron-right submenu__col-arrow" aria-hidden="true"></i>
                                  </span>
                                  <ul>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Phụ kiện và Dụng cụ" href="/phu-kien-va-dung-cu" data-prefetch="/phu-kien-va-dung-cu">
                                        Phụ kiện và Dụng cụ
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Bạt phủ xe ô tô" href="/bat-phu-xe-o-to" data-prefetch="/bat-phu-xe-o-to">
                                        Bạt phủ xe ô tô
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Phim cách nhiệt" href="/phim-cach-nhiet" data-prefetch="/phim-cach-nhiet">
                                        Phim cách nhiệt
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Thảm lót sàn ô tô" href="/tham-lot-san-o-to" data-prefetch="/tham-lot-san-o-to">
                                        Thảm lót sàn ô tô
                                      </a>
                                    </li>
                                    <li className="submenu__item submenu__item">
                                      <a className="link-underline" title="Hộc để đồ tiện lợi" href="/hoc-de-do-tien-loi" data-prefetch="/hoc-de-do-tien-loi">
                                        Hộc để đồ tiện lợi
                                      </a>
                                    </li>
                                  </ul>
                                </li>
                              </ul>
                              <related-products className="releated-products w-1/3 py-5" data-query="((id:89788347)OR         (id:89788345)OR         (id:89788342)OR         (id:89788337)OR         (id:89788334)OR         (id:89788329))" data-empty-content="Sản phẩm đang được cập nhật" data-limit="6" data-product-type="row" data-slide-group="2">
                                <div className="heading-bar ">
                                  <h2 className=" heading w-auto ">
                                    <a className="link" href="/collections/all" title="Sản phẩm khuyến mãi">
                                      Sản phẩm khuyến mãi
                                    </a>
                                  </h2>
                                </div>
                                <carousel-slider className="megamenu-products-carousel">
                                  <div className="embla">
                                    <div className="embla__viewport">
                                      <div className="embla__container product-list h-inherit [&>div]:w-full [&>div]:shrink-0 ">
                                        <div className="skeleton__product-row__item bg-background border border-neutral-50 rounded-sm relative z-10 m-0 h-full grid grid-cols-[calc(2/4.72*100%)_1fr] ">
                                          <div className="skeleton__product-row__item__image aspect-square bg-neutral-50 animate-pulse "></div>
                                          <div className="skeleton__product-row__item__body p-2 md:p-4 space-y-2">
                                            <div className="skeleton__product-row__item__title w-full h-4 bg-neutral-50 animate-pulse "></div>
                                            <div className="skeleton__product-row__item__price w-1/3 h-4 bg-neutral-50 animate-pulse "></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="embla__nav flex items-center justify-center gap-3 mt-3">
                                      <button className="embla__button embla__button--prev" type="button" aria-label="Sản phẩm trước" onClick={(e) => e.stopPropagation()}>
                                        <i className="icon fa-solid fa-chevron-left"></i>
                                      </button>
                                      <div className="embla__dots"></div>
                                      <button className="embla__button embla__button--next" type="button" aria-label="Sản phẩm sau" onClick={(e) => e.stopPropagation()}>
                                        <i className="icon fa-solid fa-chevron-right"></i>
                                      </button>
                                    </div>
                                  </div>
                                </carousel-slider>
                              </related-products>
                            </div>
                          </div>
                        </li>
                        <li className="menu-item group ">
                          <a className="menu-item__link link-underline flex items-center gap-2 text-md font-semibold" title="Tin tức" href="/tin-tuc" data-prefetch="/tin-tuc">
                            <span>
                              Tin tức
                            </span>
                          </a>
                        </li>
                        <li className="menu-item group ">
                          <a className="menu-item__link link-underline flex items-center gap-2 text-md font-semibold" title="Bảng giá" href="/bang-gia" data-prefetch="/bang-gia">
                            <span>
                              Bảng giá
                            </span>
                          </a>
                        </li>
                        <li className="menu-item group ">
                          <a className="menu-item__link link-underline flex items-center gap-2 text-md font-semibold" title="Giới thiệu" href="/gioi-thieu" data-prefetch="/gioi-thieu">
                            <span>
                              Giới thiệu
                            </span>
                          </a>
                        </li>
                        <li className="menu-item group ">
                          <a className="menu-item__link link-underline flex items-center gap-2 text-md font-semibold" title="Liên hệ" href="/lien-he" data-prefetch="/lien-he">
                            <span>
                              Liên hệ
                            </span>
                          </a>
                        </li>
                      </ul>
                    </nav>
                  </div>
                  <div className=" navigation-arrows ">
                    <button className="btn prev px-1">
                      <i className=" disabled icon fa-solid fa-chevron-left link"></i>
                    </button>
                    {" "}
                    <button className="btn next px-1 ">
                      <i className=" icon fa-solid fa-chevron-right link"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="header-icon-wrapper flex items-center justify-end gap-2 xl:gap-4 ">
              <div className="header-box-live mr-1 lg:mr-0 dnone md:block ">
                <button data-mobile-link="https://www.facebook.com/Saccapabha" style={{ "--header-live-color": "#ff0000" } as CSSProperties} className="btn-live transition-all hover:scale-105">
                  LIVE
                </button>
              </div>
              <portal-opener className="booking-opener dnone md:block">
                <button type="button" data-portal="#booking-portal" title="Đặt lịch" className="booking-cta btn btn--primary font-semibold inline-flex items-center gap-2 whitespace-nowrap active:scale-95 transition-all">
                  <i className="icon fa-regular fa-calendar"></i>
                  Đặt lịch
                </button>
              </portal-opener>
              <portal-opener className=" search-opener ">
                <a data-portal="#search-drawer" href="/search" title="tìm kiếm" className=" header-icon-group flex gap-2 items-center hover:scale-110 active:scale-95 transition-all duration-150 ">
                  <div className="header-icon w-[3.6rem] h-[3.6rem] p-2 rounded-full flex items-center justify-center ">
                    <i className="icon fa-solid fa-magnifying-glass text-5"></i>
                  </div>
                </a>
              </portal-opener>
              <a href="/account/login" title="Đăng nhập" className="header-icon-group dnone md:flex gap-2 items-center hover:scale-110 active:scale-95 transition-all duration-150 ">
                <div className="header-icon w-[3.6rem] h-[3.6rem] p-2 rounded-full flex items-center justify-center ">
                  <i className="icon fa-regular fa-user"></i>
                </div>
              </a>
              <portal-opener>
                <a data-portal="#cart-drawer" href="/cart" title="Giỏ hàng" className="mini-cart header-icon-group flex gap-2 items-center cart-group hover:scale-110 active:scale-95 transition-all duration-150 ">
                  <div className="header-icon w-[3.6rem] h-[3.6rem] p-2 rounded-full flex items-center justify-center relative">
                    <i className="icon fa-solid fa-cart-shopping"></i>
                    <span className="cart-count flex items-center count_item count_item_pr justify-center rounded-full absolute font-semibold">
                      0
                    </span>
                  </div>
                </a>
              </portal-opener>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

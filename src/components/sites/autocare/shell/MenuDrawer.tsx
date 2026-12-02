"use client";
export function MenuDrawer() {
  return (
    <>
      <menu-drawer className="portal portal--drawer" id="menu-drawer" data-type="drawer" data-animation="slide-in-left">
        <dialog className="portal-dialog">
          <div className="portal-overlay"></div>
          <div className="portal-inner animation bg-background h-full grid grid-rows-[auto_1fr_auto]">
            <div className="navigation-header pt-4 flex justify-between items-center border-b pb-3 border-neutral-50 px-4">
              <a href="/account/login" title="Đăng nhập" className="header-icon-group flex gap-2 items-center account-group hover:bg-neutral-50 active:scale-95 transition-all duration-150 px-2 py-1 rounded-sm ">
                <div className="header-icon w-[3.6rem] h-[3.6rem] p-2 rounded-sm flex items-center justify-center border border-neutral-50">
                  <i className="icon fa-regular fa-user"></i>
                </div>
                <div className=" ">
                  <span className="text-xs">
                    Tài khoản
                  </span>
                  {" "}
                  <span className="font-semibold block">
                    Đăng nhập
                  </span>
                </div>
              </a>
              <button type="button" id="PortalClose-menu-crawer" className="w-[3.2rem] h-[3.2rem] rounded-full border border-neutral-50 text-neutral-200 flex items-center justify-center active:scale-95 transition-transform hover:bg-neutral-50">
                <i className="icon fa-solid fa-xmark"></i>
              </button>
            </div>
            <nav className="navigation-vertical overflow-y-auto no-scrollbar ">
              <ul className="">
                <li className="menu-item px-6 group hover:bg-neutral-50 -mt-[1px]">
                  <a href="/" data-prefetch="" className="menu-item__link flex items-center gap-3.5 py-3 font-semibold " title="Trang chủ">
                    <span>
                      Trang chủ
                    </span>
                  </a>
                </li>
                <li className="menu-item px-6 group hover:bg-neutral-50 -mt-[1px]">
                  <a href="/dich-vu" data-prefetch="" className="menu-item__link flex items-center gap-3.5 py-3 font-semibold " title="Dịch vụ chăm xe">
                    <span>
                      Dịch vụ chăm xe
                    </span>
                    <i className="icon fa-solid fa-chevron-right ml-auto" data-toggle-submenu=""></i>
                  </a>
                  <div className="submenu p-4 lg:group-hover:block overflow-auto mega-menu bg-white ">
                    <div data-toggle-submenu="" className="relative toggle-submenu -mt-4 -mx-4 mb-4 bg-neutral-50 p-3 font-semibold flex justify-between lg:hidden">
                      <span className="mr-3">
                        <i className="icon fa-solid fa-chevron-left mr-auto text-neutral-200"></i>
                      </span>
                      <span className="mx-auto">
                        Dịch vụ chăm xe
                      </span>
                    </div>
                    <ul className="submenu__list flex flex-col gap-3 ">
                      <li className="submenu__col">
                        <span className="submenu__item submenu__item--main submenu__item submenu__item--main mb-3 font-semibold">
                          <a className="link font-semibold" data-prefetch="" href="/dich-vu" title="Thông tin chung">
                            Thông tin chung
                          </a>
                        </span>
                        <ul className="list-disc pl-4 flex-col flex">
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/dich-vu" title="Tất cả dịch vụ chăm xe">
                              Tất cả dịch vụ chăm xe
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/bang-gia" title="Bảng giá dịch vụ">
                              Bảng giá dịch vụ
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" target="_blank" href="/pages/he-thong-cua-hang" title="Hệ thống showroom">
                              Hệ thống showroom
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li className="submenu__col">
                        <span className="submenu__item submenu__item--main submenu__item submenu__item--main mb-3 font-semibold">
                          <a className="link font-semibold" data-prefetch="" href="/cham-soc-ngoai-that" title="Chăm sóc ngoại thất">
                            Chăm sóc ngoại thất
                          </a>
                        </span>
                        <ul className="list-disc pl-4 flex-col flex">
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/rua-xe-detailing" title="Rửa Xe Detailing Ngoại Thất">
                              Rửa Xe Detailing Ngoại Thất
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/danh-bong-phuc-hoi-son" title="Đánh Bóng Phục Hồi Sơn">
                              Đánh Bóng Phục Hồi Sơn
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/dan-phim-cach-nhiet" title="Dán Phim Cách Nhiệt">
                              Dán Phim Cách Nhiệt
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li className="submenu__col">
                        <span className="submenu__item submenu__item--main submenu__item submenu__item--main mb-3 font-semibold">
                          <a className="link font-semibold" data-prefetch="" href="/bao-ve-son-cao-cap" title="Bảo vệ sơn cao cấp">
                            Bảo vệ sơn cao cấp
                          </a>
                        </span>
                        <ul className="list-disc pl-4 flex-col flex">
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/dan-ppf-nhap-khau" title="Dán PPF Nhập Khẩu">
                              Dán PPF Nhập Khẩu
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/phu-ceramic-cao-cap" title="Phủ Ceramic Cao Cấp 9H">
                              Phủ Ceramic Cao Cấp 9H
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li className="submenu__col">
                        <span className="submenu__item submenu__item--main submenu__item submenu__item--main mb-3 font-semibold">
                          <a className="link font-semibold" data-prefetch="" href="/noi-that-xe-dien" title="Nội thất & Xe điện">
                            {"Nội thất & Xe điện"}
                          </a>
                        </span>
                        <ul className="list-disc pl-4 flex-col flex">
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/detailing-noi-that-cao-cap" title="Detailing Nội Thất Cao Cấp">
                              Detailing Nội Thất Cao Cấp
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/khu-mui-diet-khuan-ozone" title="Khử Mùi & Diệt Khuẩn Ozone">
                              {"Khử Mùi & Diệt Khuẩn Ozone"}
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/ev-clean-refresh" title="EV Clean & Refresh">
                              {"EV Clean & Refresh"}
                            </a>
                          </li>
                        </ul>
                      </li>
                    </ul>
                    <div className="mega-menu__extra mt-4">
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
                <li className="menu-item px-6 group hover:bg-neutral-50 -mt-[1px]">
                  <a href="/collections/all" data-prefetch="" className="menu-item__link flex items-center gap-3.5 py-3 font-semibold " title="Sản phẩm">
                    <span>
                      Sản phẩm
                    </span>
                    <i className="icon fa-solid fa-chevron-right ml-auto" data-toggle-submenu=""></i>
                  </a>
                  <div className="submenu p-4 lg:group-hover:block overflow-auto mega-menu bg-white ">
                    <div data-toggle-submenu="" className="relative toggle-submenu -mt-4 -mx-4 mb-4 bg-neutral-50 p-3 font-semibold flex justify-between lg:hidden">
                      <span className="mr-3">
                        <i className="icon fa-solid fa-chevron-left mr-auto text-neutral-200"></i>
                      </span>
                      <span className="mx-auto">
                        Sản phẩm
                      </span>
                    </div>
                    <ul className="submenu__list flex flex-col gap-3 ">
                      <li className="submenu__col">
                        <span className="submenu__item submenu__item--main submenu__item submenu__item--main mb-3 font-semibold">
                          <a className="link font-semibold" data-prefetch="" href="/cs-ngoai-that-bao-duong" title="Chăm sóc ngoại thất & bảo dưỡng">
                            {"Chăm sóc ngoại thất & bảo dưỡng"}
                          </a>
                        </span>
                        <ul className="list-disc pl-4 flex-col flex">
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/nuoc-rua-xe" title="Nước rửa xe">
                              Nước rửa xe
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/dung-dich-tay-rua" title="Dung dịch tẩy rửa">
                              Dung dịch tẩy rửa
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/ve-sinh-khoang-may" title="Vệ sinh khoang máy">
                              Vệ sinh khoang máy
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/dau-nhot-dong-co" title="Dầu nhớt động cơ">
                              Dầu nhớt động cơ
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li className="submenu__col">
                        <span className="submenu__item submenu__item--main submenu__item submenu__item--main mb-3 font-semibold">
                          <a className="link font-semibold" data-prefetch="" href="/bao-ve-danh-bong-son" title="Bảo vệ & đánh bóng sơn xe">
                            {"Bảo vệ & đánh bóng sơn xe"}
                          </a>
                        </span>
                        <ul className="list-disc pl-4 flex-col flex">
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/sap-phu-bao-ve-son" title="Sáp phủ & Bảo vệ sơn">
                              {"Sáp phủ & Bảo vệ sơn"}
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/danh-bong-hieu-chinh-son" title="Đánh bóng & Hiệu chỉnh sơn">
                              {"Đánh bóng & Hiệu chỉnh sơn"}
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/cham-soc-kinh-xe" title="Chăm sóc kính xe">
                              Chăm sóc kính xe
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li className="submenu__col">
                        <span className="submenu__item submenu__item--main submenu__item submenu__item--main mb-3 font-semibold">
                          <a className="link font-semibold" data-prefetch="" href="/noi-that-huong-thom" title="Nội thất & hương thơm">
                            {"Nội thất & hương thơm"}
                          </a>
                        </span>
                        <ul className="list-disc pl-4 flex-col flex">
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/cham-soc-noi-that" title="Chăm sóc nội thất">
                              Chăm sóc nội thất
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/nuoc-hoa-khu-mui" title="Nước hoa & Khử mùi">
                              {"Nước hoa & Khử mùi"}
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li className="submenu__col">
                        <span className="submenu__item submenu__item--main submenu__item submenu__item--main mb-3 font-semibold">
                          <a className="link font-semibold" data-prefetch="" href="/thiet-bi-ho-tro-dien-tu" title="Thiết bị hỗ trợ điện tử">
                            Thiết bị hỗ trợ điện tử
                          </a>
                        </span>
                        <ul className="list-disc pl-4 flex-col flex">
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/may-hut-bui-o-to" title="Máy hút bụi ô tô">
                              Máy hút bụi ô tô
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/may-loc-khong-khi-o-to" title="Máy lọc không khí ô tô">
                              Máy lọc không khí ô tô
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/camera-hanh-trinh" title="Camera hành trình">
                              Camera hành trình
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/thiet-bi-sac" title="Thiết bị sạc">
                              Thiết bị sạc
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/bo-chuyen-doi-sac-o-to-dien" title="Bộ chuyển đổi sạc ô tô điện">
                              Bộ chuyển đổi sạc ô tô điện
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li className="submenu__col">
                        <span className="submenu__item submenu__item--main submenu__item submenu__item--main mb-3 font-semibold">
                          <a className="link font-semibold" data-prefetch="" href="/an-toan-lop-xe" title="An toàn & lốp xe">
                            {"An toàn & lốp xe"}
                          </a>
                        </span>
                        <ul className="list-disc pl-4 flex-col flex">
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/thiet-bi-giam-sat-va-an-toan-lop" title="Thiết bị giám sát & an toàn lốp">
                              {"Thiết bị giám sát & an toàn lốp"}
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/bom-lop-mini-o-to" title="Bơm lốp mini ô tô">
                              Bơm lốp mini ô tô
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/cham-soc-lop-vanh" title="Chăm sóc lốp & Vành">
                              {"Chăm sóc lốp & Vành"}
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/dem-hoi-ghe-sau-o-to-chiu-luc" title="Đệm hơi ghế sau ô tô chịu lực">
                              Đệm hơi ghế sau ô tô chịu lực
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li className="submenu__col">
                        <span className="submenu__item submenu__item--main submenu__item submenu__item--main mb-3 font-semibold">
                          <a className="link font-semibold" data-prefetch="" href="/phu-kien-dung-cu-ngoai-that" title="Phụ kiện & dụng cụ ngoại thất">
                            {"Phụ kiện & dụng cụ ngoại thất"}
                          </a>
                        </span>
                        <ul className="list-disc pl-4 flex-col flex">
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/phu-kien-va-dung-cu" title="Phụ kiện và Dụng cụ">
                              Phụ kiện và Dụng cụ
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/bat-phu-xe-o-to" title="Bạt phủ xe ô tô">
                              Bạt phủ xe ô tô
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/phim-cach-nhiet" title="Phim cách nhiệt">
                              Phim cách nhiệt
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/tham-lot-san-o-to" title="Thảm lót sàn ô tô">
                              Thảm lót sàn ô tô
                            </a>
                          </li>
                          <li className="submenu__item submenu__item">
                            <a className="link" data-prefetch="" href="/hoc-de-do-tien-loi" title="Hộc để đồ tiện lợi">
                              Hộc để đồ tiện lợi
                            </a>
                          </li>
                        </ul>
                      </li>
                    </ul>
                    <div className="mega-menu__extra mt-4">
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
                <li className="menu-item px-6 group hover:bg-neutral-50 -mt-[1px]">
                  <a href="/tin-tuc" data-prefetch="" className="menu-item__link flex items-center gap-3.5 py-3 font-semibold " title="Tin tức">
                    <span>
                      Tin tức
                    </span>
                  </a>
                </li>
                <li className="menu-item px-6 group hover:bg-neutral-50 -mt-[1px]">
                  <a href="/bang-gia" data-prefetch="" className="menu-item__link flex items-center gap-3.5 py-3 font-semibold " title="Bảng giá">
                    <span>
                      Bảng giá
                    </span>
                  </a>
                </li>
                <li className="menu-item px-6 group hover:bg-neutral-50 -mt-[1px]">
                  <a href="/gioi-thieu" data-prefetch="" className="menu-item__link flex items-center gap-3.5 py-3 font-semibold " title="Giới thiệu">
                    <span>
                      Giới thiệu
                    </span>
                  </a>
                </li>
                <li className="menu-item px-6 group hover:bg-neutral-50 -mt-[1px]">
                  <a href="/lien-he" data-prefetch="" className="menu-item__link flex items-center gap-3.5 py-3 font-semibold " title="Liên hệ">
                    <span>
                      Liên hệ
                    </span>
                  </a>
                </li>
              </ul>
            </nav>
            <div className="navigation-footer 4 border-t border-neutral-50 flex">
              <div className="w-1/2">
                <a href="/he-thong-cua-hang" title="Hệ thống cửa hàng" className="header-icon-group flex gap-2 items-center hover:bg-neutral-50 transition-all duration-150 px-2 py-4 store-group">
                  <div className="header-icon w-[3.6rem] h-[3.6rem] p-2 rounded-sm flex items-center justify-center border border-neutral-50">
                    <i className="icon fa-solid fa-store"></i>
                  </div>
                  <div>
                    <span className="text-xs">
                      Hệ thống cửa hàng
                    </span>
                  </div>
                </a>
              </div>
              <div className="w-1/2">
                <a className="header-icon-group flex gap-2 items-center hover:bg-neutral-50 transition-all duration-150 px-2 py-4 phone-group " href="tel:0859571638" title="0859.571.638">
                  <div className="header-icon w-[3.6rem] h-[3.6rem] p-2 rounded-sm flex items-center justify-center border border-neutral-50">
                    <i className="icon fa-solid fa-phone-volume"></i>
                  </div>
                  <div>
                    <span className="text-xs">
                      Hotline:{" "}
                      <b>
                        0859.571.638
                      </b>
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </dialog>
      </menu-drawer>
    </>
  );
}

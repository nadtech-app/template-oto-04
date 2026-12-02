import { ArticleMediaCard } from "@/components/sites/autocare/blog/ArticleMediaCard";
import { articles } from "@/lib/articles";

export function BlogSidebar() {
  return (
    <>
      <div className="bg-background mb-5 h-auto px-0 z-10 relative flex flex-col rounded-sm">
        <aside className="aside-item blog-sidebar aside-item py-5 px-5 border border-neutral-50 rounded-lg mb-5">
          <div className="aside-title">
            <h2 className="title-head margin-top-0 text-base font-semibold mb-4 pb-3 border-b border-neutral-50">
              <span>
                DANH MỤC
              </span>
            </h2>
          </div>
          <div className="aside-content">
            <nav className="nav-category navbar-toggleable-md">
              <ul className="space-y-3 ">
                <li className="nav-item">
                  <a className="nav-link link" href="/">
                    Trang chủ
                  </a>
                </li>
                <li className="nav-item ">
                  <details>
                    <summary className="flex items-center justify-between link">
                      <a href="/dich-vu" className=" nav-link ">
                        Dịch vụ chăm xe
                      </a>
                      <i className="icon fa-solid fa-chevron-right summary-icon cursor-pointer transition duration-150"></i>
                    </summary>
                    <ul className="dropdown-menu mt-3 pl-2 flex flex-col gap-2">
                      <li className="dropdown-submenu nav-item">
                        <details>
                          <summary className="flex items-center justify-between link">
                            <a className="nav-link " href="/dich-vu">
                              Thông tin chung
                            </a>
                            <i className="icon fa-solid fa-chevron-right summary-icon cursor-pointer transition duration-150"></i>
                          </summary>
                          <ul className="dropdown-menu pl-2 flex flex-col gap-1 mt-2">
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/dich-vu">
                                Tất cả dịch vụ chăm xe
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/bang-gia">
                                Bảng giá dịch vụ
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/pages/he-thong-cua-hang">
                                Hệ thống showroom
                              </a>
                            </li>
                          </ul>
                        </details>
                      </li>
                      <li className="dropdown-submenu nav-item">
                        <details>
                          <summary className="flex items-center justify-between link">
                            <a className="nav-link " href="/cham-soc-ngoai-that">
                              Chăm sóc ngoại thất
                            </a>
                            <i className="icon fa-solid fa-chevron-right summary-icon cursor-pointer transition duration-150"></i>
                          </summary>
                          <ul className="dropdown-menu pl-2 flex flex-col gap-1 mt-2">
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/rua-xe-detailing">
                                Rửa Xe Detailing Ngoại Thất
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/danh-bong-phuc-hoi-son">
                                Đánh Bóng Phục Hồi Sơn
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/dan-phim-cach-nhiet">
                                Dán Phim Cách Nhiệt
                              </a>
                            </li>
                          </ul>
                        </details>
                      </li>
                      <li className="dropdown-submenu nav-item">
                        <details>
                          <summary className="flex items-center justify-between link">
                            <a className="nav-link " href="/bao-ve-son-cao-cap">
                              Bảo vệ sơn cao cấp
                            </a>
                            <i className="icon fa-solid fa-chevron-right summary-icon cursor-pointer transition duration-150"></i>
                          </summary>
                          <ul className="dropdown-menu pl-2 flex flex-col gap-1 mt-2">
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/dan-ppf-nhap-khau">
                                Dán PPF Nhập Khẩu
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/phu-ceramic-cao-cap">
                                Phủ Ceramic Cao Cấp 9H
                              </a>
                            </li>
                          </ul>
                        </details>
                      </li>
                      <li className="dropdown-submenu nav-item">
                        <details>
                          <summary className="flex items-center justify-between link">
                            <a className="nav-link " href="/noi-that-xe-dien">
                              {"Nội thất & Xe điện"}
                            </a>
                            <i className="icon fa-solid fa-chevron-right summary-icon cursor-pointer transition duration-150"></i>
                          </summary>
                          <ul className="dropdown-menu pl-2 flex flex-col gap-1 mt-2">
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/detailing-noi-that-cao-cap">
                                Detailing Nội Thất Cao Cấp
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/khu-mui-diet-khuan-ozone">
                                {"Khử Mùi & Diệt Khuẩn Ozone"}
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/ev-clean-refresh">
                                {"EV Clean & Refresh"}
                              </a>
                            </li>
                          </ul>
                        </details>
                      </li>
                    </ul>
                  </details>
                </li>
                <li className="nav-item ">
                  <details>
                    <summary className="flex items-center justify-between link">
                      <a href="/collections/all" className=" nav-link ">
                        Sản phẩm
                      </a>
                      <i className="icon fa-solid fa-chevron-right summary-icon cursor-pointer transition duration-150"></i>
                    </summary>
                    <ul className="dropdown-menu mt-3 pl-2 flex flex-col gap-2">
                      <li className="dropdown-submenu nav-item">
                        <details>
                          <summary className="flex items-center justify-between link">
                            <a className="nav-link " href="/cs-ngoai-that-bao-duong">
                              {"Chăm sóc ngoại thất & bảo dưỡng"}
                            </a>
                            <i className="icon fa-solid fa-chevron-right summary-icon cursor-pointer transition duration-150"></i>
                          </summary>
                          <ul className="dropdown-menu pl-2 flex flex-col gap-1 mt-2">
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/nuoc-rua-xe">
                                Nước rửa xe
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/dung-dich-tay-rua">
                                Dung dịch tẩy rửa
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/ve-sinh-khoang-may">
                                Vệ sinh khoang máy
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/dau-nhot-dong-co">
                                Dầu nhớt động cơ
                              </a>
                            </li>
                          </ul>
                        </details>
                      </li>
                      <li className="dropdown-submenu nav-item">
                        <details>
                          <summary className="flex items-center justify-between link">
                            <a className="nav-link " href="/bao-ve-danh-bong-son">
                              {"Bảo vệ & đánh bóng sơn xe"}
                            </a>
                            <i className="icon fa-solid fa-chevron-right summary-icon cursor-pointer transition duration-150"></i>
                          </summary>
                          <ul className="dropdown-menu pl-2 flex flex-col gap-1 mt-2">
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/sap-phu-bao-ve-son">
                                {"Sáp phủ & Bảo vệ sơn"}
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/danh-bong-hieu-chinh-son">
                                {"Đánh bóng & Hiệu chỉnh sơn"}
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/cham-soc-kinh-xe">
                                Chăm sóc kính xe
                              </a>
                            </li>
                          </ul>
                        </details>
                      </li>
                      <li className="dropdown-submenu nav-item">
                        <details>
                          <summary className="flex items-center justify-between link">
                            <a className="nav-link " href="/noi-that-huong-thom">
                              {"Nội thất & hương thơm"}
                            </a>
                            <i className="icon fa-solid fa-chevron-right summary-icon cursor-pointer transition duration-150"></i>
                          </summary>
                          <ul className="dropdown-menu pl-2 flex flex-col gap-1 mt-2">
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/cham-soc-noi-that">
                                Chăm sóc nội thất
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/nuoc-hoa-khu-mui">
                                {"Nước hoa & Khử mùi"}
                              </a>
                            </li>
                          </ul>
                        </details>
                      </li>
                      <li className="dropdown-submenu nav-item">
                        <details>
                          <summary className="flex items-center justify-between link">
                            <a className="nav-link " href="/thiet-bi-ho-tro-dien-tu">
                              Thiết bị hỗ trợ điện tử
                            </a>
                            <i className="icon fa-solid fa-chevron-right summary-icon cursor-pointer transition duration-150"></i>
                          </summary>
                          <ul className="dropdown-menu pl-2 flex flex-col gap-1 mt-2">
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/may-hut-bui-o-to">
                                Máy hút bụi ô tô
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/may-loc-khong-khi-o-to">
                                Máy lọc không khí ô tô
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/camera-hanh-trinh">
                                Camera hành trình
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/thiet-bi-sac">
                                Thiết bị sạc
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/bo-chuyen-doi-sac-o-to-dien">
                                Bộ chuyển đổi sạc ô tô điện
                              </a>
                            </li>
                          </ul>
                        </details>
                      </li>
                      <li className="dropdown-submenu nav-item">
                        <details>
                          <summary className="flex items-center justify-between link">
                            <a className="nav-link " href="/an-toan-lop-xe">
                              {"An toàn & lốp xe"}
                            </a>
                            <i className="icon fa-solid fa-chevron-right summary-icon cursor-pointer transition duration-150"></i>
                          </summary>
                          <ul className="dropdown-menu pl-2 flex flex-col gap-1 mt-2">
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/thiet-bi-giam-sat-va-an-toan-lop">
                                {"Thiết bị giám sát & an toàn lốp"}
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/bom-lop-mini-o-to">
                                Bơm lốp mini ô tô
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/cham-soc-lop-vanh">
                                {"Chăm sóc lốp & Vành"}
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/dem-hoi-ghe-sau-o-to-chiu-luc">
                                Đệm hơi ghế sau ô tô chịu lực
                              </a>
                            </li>
                          </ul>
                        </details>
                      </li>
                      <li className="dropdown-submenu nav-item">
                        <details>
                          <summary className="flex items-center justify-between link">
                            <a className="nav-link " href="/phu-kien-dung-cu-ngoai-that">
                              {"Phụ kiện & dụng cụ ngoại thất"}
                            </a>
                            <i className="icon fa-solid fa-chevron-right summary-icon cursor-pointer transition duration-150"></i>
                          </summary>
                          <ul className="dropdown-menu pl-2 flex flex-col gap-1 mt-2">
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/phu-kien-va-dung-cu">
                                Phụ kiện và Dụng cụ
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/bat-phu-xe-o-to">
                                Bạt phủ xe ô tô
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/phim-cach-nhiet">
                                Phim cách nhiệt
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/tham-lot-san-o-to">
                                Thảm lót sàn ô tô
                              </a>
                            </li>
                            <li className="nav-item lv3">
                              <a className="nav-link link" href="/hoc-de-do-tien-loi">
                                Hộc để đồ tiện lợi
                              </a>
                            </li>
                          </ul>
                        </details>
                      </li>
                    </ul>
                  </details>
                </li>
                <li className="nav-item">
                  <a className="nav-link link" href="/tin-tuc">
                    Tin tức
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link link" href="/bang-gia">
                    Bảng giá
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link link" href="/gioi-thieu">
                    Giới thiệu
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link link" href="/lien-he">
                    Liên hệ
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </aside>
        <aside className="blog-aside aside-item blog-aside-article aside-item py-5 px-5 border border-neutral-50 rounded-lg">
          <div className="aside-title">
            <h2 className="title-head margin-top-0 text-base font-semibold mb-4 pb-3 border-b border-neutral-50">
              <span>
                <a className="link" href="/blogs/tin-tuc" title="TIN TỨC NỔI BẬT">
                  TIN TỨC NỔI BẬT
                </a>
              </span>
            </h2>
          </div>
          <div className="aside-content-article aside-content margin-top-0">
            <div className="blog-image-list space-y-4 ">
              {articles.slice(0, 3).map((a) => <ArticleMediaCard key={a.slug} a={a} />)}
            </div>
          </div>
        </aside>
      </div>
      <div className="bg-background mt-5 h-auto px-0 z-10 relative flex flex-col rounded-sm">
        <aside className="blog-aside aside-item blog-aside-article aside-item md:py-5 py-4 border-t border-neutral-50">
          <div className="aside-title">
            <h2 className="title-head margin-top-0 text-base font-semibold mb-3">
              Tags
            </h2>
          </div>
          <div className="aside-content-article aside-content mt-3 ">
            <div className="blog-tag-list flex flex-wrap gap-2">
              <a className="border px-3 py-1 rounded-sm border-secondary text-secondary hover:bg-secondary hover:text-background" href="/blogs/all/tagged/dich-vu" title="Dịch vụ">
                Dịch vụ
              </a>
              <a className="border px-3 py-1 rounded-sm border-secondary text-secondary hover:bg-secondary hover:text-background" href="/blogs/all/tagged/khuyen-mai" title="Khuyến mãi">
                Khuyến mãi
              </a>
              <a className="border px-3 py-1 rounded-sm border-secondary text-secondary hover:bg-secondary hover:text-background" href="/blogs/all/tagged/kien-thuc" title="Kiến thức">
                Kiến thức
              </a>
              <a className="border px-3 py-1 rounded-sm border-secondary text-secondary hover:bg-secondary hover:text-background" href="/blogs/all/tagged/meo-cham-soc" title="Mẹo chăm sóc">
                Mẹo chăm sóc
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

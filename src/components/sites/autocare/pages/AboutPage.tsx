import type { CSSProperties } from "react";

export function AboutPage() {
  return (
    <>
      <div className="breadcrumbs">
        <div className="container">
          <ul className=" breadcrumb py-3 flex flex-wrap items-center text-xs md:text-sm">
            <li className="home">
              <a className="link" href="/" title="Trang chủ">
                <span>
                  Trang chủ
                </span>
              </a>
              {" "}
              <span className="mx-1 md:mx-2 inline-block">
                {" "}/
              </span>
            </li>
            <li>
              <span className="text-neutral-300">
                {"Giới thiệu EGA AutoCare — Phụ kiện & chăm sóc xe điện"}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <section className="section main-page " style={{ "--section-margin": "0px 0px 40px", "--section-margin-mb": "0px 0px 20px" } as CSSProperties}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-custom justify-center gap-gutter" style={{ "--grid-col": "80%" } as CSSProperties}>
            <div>
              <div className="bg-background rounded-lg px-3 py-4 md:px-6 md:py-6 mb-6">
                <h1 className="section-heading text-h4 font-semibold mb-2">
                  Giới thiệu
                </h1>
                <div className="page-content ">
                  <div className="rte">
                    <div className="prose text-base w-full max-w-full content ">
                      <p>
                        <strong>
                          EGA AutoCare
                        </strong>
                        {" "}là hệ thống chuyên cung cấp phụ kiện và giải pháp chăm sóc xe hơi, đặc biệt tập trung vào dòng{" "}
                        <strong>
                          xe ô tô điện
                        </strong>
                        {" "}đang phát triển mạnh tại Việt Nam. Chúng tôi mang đến camera hành trình, màn hình Android/CarPlay, âm thanh, phim cách nhiệt, thiết bị sạc EV, dung dịch chăm sóc sơn và các phụ kiện nội – ngoại thất chính hãng.
                      </p>
                      <h3>
                        Vì sao chọn EGA AutoCare?
                      </h3>
                      <ul>
                        <li>
                          100% sản phẩm chính hãng, đầy đủ bảo hành nhà sản xuất.
                        </li>
                        <li>
                          Đội ngũ kỹ thuật viên lắp đặt tận nơi, tay nghề cao.
                        </li>
                        <li>
                          Am hiểu đặc thù xe điện: sạc, cách nhiệt, tiết kiệm điện năng.
                        </li>
                        <li>
                          Tư vấn theo đúng dòng xe và nhu cầu sử dụng.
                        </li>
                        <li>
                          Chính sách đổi trả – bảo hành minh bạch.
                        </li>
                      </ul>
                      <h3>
                        Cam kết
                      </h3>
                      <p>
                        Mỗi sản phẩm đến tay khách hàng đều được kiểm tra kỹ trước khi giao và lắp đặt. Mọi thắc mắc vui lòng liên hệ hotline{" "}
                        <strong>
                          0859.571.638
                        </strong>
                        {" "}để được hỗ trợ nhanh nhất.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function PricingPage() {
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
                Bảng giá dịch vụ
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="container pricing-page" data-pricing-source="" data-booking-enabled="1" data-cta-text="Đặt lịch gói này" data-featured-label="Phổ biến nhất">
        <header className="pricing-page__head text-center">
          <h1 className="pricing-page__title">
            Bảng giá dịch vụ
          </h1>
          <p className="pricing-page__intro text-neutral-300 max-w-[60rem] mx-auto">
            Bảng giá minh bạch cho từng gói chăm sóc xe. So sánh chi tiết để chọn gói phù hợp nhất.
          </p>
        </header>
        <h3>
          {"Rửa & Vệ sinh"}
        </h3>
        <table>
          <thead>
            <tr>
              <th>
                {"Rửa & Vệ sinh"}
                <br />
                Gói dịch vụ
              </th>
              <th>
                Rửa tiêu chuẩn
              </th>
              <th>
                Rửa nâng cao
              </th>
              <th>
                <h6>
                  Rửa chi tiết
                </h6>
              </th>
              <th>
                Rửa Premium
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                Cấp độ
              </td>
              <td>
                Cơ bản
              </td>
              <td>
                Phổ biến
              </td>
              <td>
                Nâng cao
              </td>
              <td>
                Cao cấp
              </td>
            </tr>
            <tr>
              <td>
                Giá
              </td>
              <td>
                150.000đ
              </td>
              <td>
                250.000đ
              </td>
              <td>
                450.000đ
              </td>
              <td>
                700.000đ
              </td>
            </tr>
            <tr>
              <td>
                Ghi chú
              </td>
              <td>
                / lần
              </td>
              <td>
                / lần
              </td>
              <td>
                / lần
              </td>
              <td>
                / lần
              </td>
            </tr>
            <tr>
              <td>
                Rửa ngoại thất
                <br />
                Bọt tuyết, rửa xe, vệ sinh mâm lốp
              </td>
              <td>
                v
              </td>
              <td>
                v
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
            </tr>
            <tr>
              <td>
                Vệ sinh nội thất cơ bản
                <br />
                Hút bụi, lau chùi bề mặt
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
            </tr>
            <tr>
              <td>
                Vệ sinh chi tiết nội thất
                <br />
                Vệ sinh sâu từng ngóc ngách
              </td>
              <td>
                x
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
            </tr>
            <tr>
              <td>
                Vệ sinh khoang máy
                <br />
                {"Làm sạch & bảo dưỡng khoang máy"}
              </td>
              <td>
                ✗
              </td>
              <td>
                ✗
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
            </tr>
            <tr>
              <td>
                {"Khử mùi & diệt khuẩn"}
                <br />
                Khử mùi nội thất, diệt khuẩn
              </td>
              <td>
                ✗
              </td>
              <td>
                ✗
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
            </tr>
            <tr>
              <td>
                {"Dưỡng lốp & bảo vệ nhựa"}
                <br />
                Dưỡng lốp, bảo vệ chi tiết nhựa
              </td>
              <td>
                ✗
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
            </tr>
          </tbody>
        </table>
        <h3>
          Chăm sóc ngoại thất
        </h3>
        <table>
          <thead>
            <tr>
              <th>
                Chăm sóc ngoại thất
                <br />
                Gói dịch vụ
              </th>
              <th>
                Đánh bóng 1 bước
              </th>
              <th>
                Đánh bóng 2 bước
              </th>
              <th>
                <h6>
                  Phủ Ceramic
                </h6>
              </th>
              <th>
                Ceramic + PPF
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                Cấp độ
              </td>
              <td>
                Cơ bản
              </td>
              <td>
                Phổ biến
              </td>
              <td>
                Nâng cao
              </td>
              <td>
                Cao cấp
              </td>
            </tr>
            <tr>
              <td>
                Giá
              </td>
              <td>
                800.000đ
              </td>
              <td>
                1.500.000đ
              </td>
              <td>
                4.500.000đ
              </td>
              <td>
                12.000.000đ
              </td>
            </tr>
            <tr>
              <td>
                Ghi chú
              </td>
              <td>
                / lần
              </td>
              <td>
                / lần
              </td>
              <td>
                / gói
              </td>
              <td>
                / gói
              </td>
            </tr>
            <tr>
              <td>
                Xử lý xước nhẹ
                <br />
                Đánh bóng xoá vệt xước xoáy nhẹ
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
            </tr>
            <tr>
              <td>
                Phục hồi độ bóng sâu
                <br />
                Đánh bóng nhiều cấp độ, phục hồi sơn xỉn màu
              </td>
              <td>
                ✗
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
            </tr>
            <tr>
              <td>
                Phủ Ceramic bảo vệ sơn
                <br />
                Lớp phủ chống bám bẩn, chống oxy hoá
              </td>
              <td>
                ✗
              </td>
              <td>
                ✗
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
            </tr>
            <tr>
              <td>
                Dán PPF chống đá văng
                <br />
                Phim bảo vệ sơn, tự phục hồi xước nhẹ
              </td>
              <td>
                ✗
              </td>
              <td>
                ✗
              </td>
              <td>
                ✗
              </td>
              <td>
                ✓
              </td>
            </tr>
            <tr>
              <td>
                Bảo hành lớp phủ
                <br />
                Thời hạn bảo hành hiệu quả lớp phủ
              </td>
              <td>
                ✗
              </td>
              <td>
                ✗
              </td>
              <td>
                24 tháng
              </td>
              <td>
                36 tháng
              </td>
            </tr>
          </tbody>
        </table>
        <h3>
          Chăm sóc nội thất
        </h3>
        <table>
          <thead>
            <tr>
              <th>
                Chăm sóc nội thất
                <br />
                Gói dịch vụ
              </th>
              <th>
                Vệ sinh cơ bản
              </th>
              <th>
                Vệ sinh chi tiết
              </th>
              <th>
                <h6>
                  Detailing nội thất
                </h6>
              </th>
              <th>
                Detailing + Ozone
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                Cấp độ
              </td>
              <td>
                Cơ bản
              </td>
              <td>
                Phổ biến
              </td>
              <td>
                Nâng cao
              </td>
              <td>
                Cao cấp
              </td>
            </tr>
            <tr>
              <td>
                Giá
              </td>
              <td>
                300.000đ
              </td>
              <td>
                600.000đ
              </td>
              <td>
                900.000đ
              </td>
              <td>
                1.400.000đ
              </td>
            </tr>
            <tr>
              <td>
                Ghi chú
              </td>
              <td>
                / lần
              </td>
              <td>
                / lần
              </td>
              <td>
                / lần
              </td>
              <td>
                / lần
              </td>
            </tr>
            <tr>
              <td>
                Hút bụi toàn bộ khoang lái
                <br />
                Kể cả gầm ghế, khe cửa
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
            </tr>
            <tr>
              <td>
                Vệ sinh ghế da / nỉ
                <br />
                Dụng cụ chuyên dụng theo chất liệu
              </td>
              <td>
                ✗
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
            </tr>
            <tr>
              <td>
                {"Dưỡng da & nhựa"}
                <br />
                Chống nứt nẻ, bạc màu
              </td>
              <td>
                ✗
              </td>
              <td>
                ✗
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
            </tr>
            <tr>
              <td>
                Khử mùi bằng máy Ozone
                <br />
                Diệt khuẩn, khử mùi tận gốc
              </td>
              <td>
                ✗
              </td>
              <td>
                ✗
              </td>
              <td>
                ✗
              </td>
              <td>
                ✓
              </td>
            </tr>
            <tr>
              <td>
                Vệ sinh trần xe
                <br />
                Làm sạch trần, không để lại ố nước
              </td>
              <td>
                ✗
              </td>
              <td>
                ✗
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
            </tr>
          </tbody>
        </table>
        <h3>
          Dịch vụ khác
        </h3>
        <table>
          <thead>
            <tr>
              <th>
                Dịch vụ khác
                <br />
                Gói dịch vụ
              </th>
              <th>
                Gói cơ bản
              </th>
              <th>
                Gói nâng cao
              </th>
              <th>
                <h6>
                  Gói toàn diện
                </h6>
              </th>
              <th>
                Gói VIP
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                Cấp độ
              </td>
              <td>
                Cơ bản
              </td>
              <td>
                Phổ biến
              </td>
              <td>
                Nâng cao
              </td>
              <td>
                Cao cấp
              </td>
            </tr>
            <tr>
              <td>
                Giá
              </td>
              <td>
                500.000đ
              </td>
              <td>
                1.500.000đ
              </td>
              <td>
                2.800.000đ
              </td>
              <td>
                4.000.000đ
              </td>
            </tr>
            <tr>
              <td>
                Ghi chú
              </td>
              <td>
                / gói
              </td>
              <td>
                / gói
              </td>
              <td>
                / gói
              </td>
              <td>
                / gói
              </td>
            </tr>
            <tr>
              <td>
                Dán phim cách nhiệt
                <br />
                Giảm nóng, chống tia UV
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
            </tr>
            <tr>
              <td>
                Phủ gầm chống ồn
                <br />
                Cách âm, chống han gỉ gầm xe
              </td>
              <td>
                ✗
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
            </tr>
            <tr>
              <td>
                Vệ sinh khoang máy
                <br />
                Làm sạch, dưỡng bảo vệ khoang máy
              </td>
              <td>
                ✗
              </td>
              <td>
                ✗
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
            </tr>
            <tr>
              <td>
                {"Kiểm tra & bổ sung dung dịch"}
                <br />
                Nước làm mát, nước rửa kính, dầu phanh
              </td>
              <td>
                ✗
              </td>
              <td>
                ✗
              </td>
              <td>
                ✓
              </td>
              <td>
                ✓
              </td>
            </tr>
            <tr>
              <td>
                Cứu hộ ưu tiên 24/7
                <br />
                Hỗ trợ khẩn cấp trong thời gian bảo hành gói
              </td>
              <td>
                ✗
              </td>
              <td>
                ✗
              </td>
              <td>
                ✗
              </td>
              <td>
                ✓
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

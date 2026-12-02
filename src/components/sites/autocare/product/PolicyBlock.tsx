"use client";
export function PolicyBlock() {
  return (
    <>
      <div className="ega-policy-block">
        <p className="ega-policy-block__title">
          Dịch vụ áp dụng
        </p>
        <div className="ega-policy-list">
          <div className="ega-policy-row" data-tooltip-item="">
            <div className="ega-policy-row__icon">
              <img loading="lazy" width={24} height={24} src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/policy_product_image_1.webp" onError={(e) => { e.currentTarget.style.display = "none"; (e.currentTarget.nextElementSibling as HTMLElement).style.display = "flex"; }} alt="Trả góp <b>lãi suất 0%</b>" />
              <div className="ega-fallback-icon" style={{ display: "none" }}>
                <i className="fa-regular fa-clock" style={{ fontSize: "24px" }} aria-hidden="true"></i>
              </div>
            </div>
            <div className="ega-policy-row__text">
              <p className="ega-policy-row__title">
                Trả góp{" "}
                <b>
                  lãi suất 0%
                </b>
              </p>
              <div className="ega-tooltip-box" data-tooltip={"Trả sau với Fundiin\r\nDuyệt nhanh mua ngay trong 5 giây chỉ với ảnh CMND/CCCD mặt trước."} data-title="Trả góp <b>lãi suất 0%</b>">
                <span className="ega-tooltip-icon">
                  <i className="fa-solid fa-circle-info" style={{ fontSize: "16px" }} aria-hidden="true"></i>
                </span>
                <div className="ega-tooltip-content">
                  <div className="ega-tooltip-inner break-word">
                    Trả sau với Fundiin Duyệt nhanh mua ngay trong 5 giây chỉ với ảnh CMND/CCCD mặt trước.
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="ega-policy-row" data-tooltip-item="">
            <div className="ega-policy-row__icon">
              <img loading="lazy" width={24} height={24} src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/policy_product_image_2.webp" onError={(e) => { e.currentTarget.style.display = "none"; (e.currentTarget.nextElementSibling as HTMLElement).style.display = "flex"; }} alt="Freeship & thi công tận nơi (Đặt trước 16h00, áp dụng HN và HCM)" />
              <div className="ega-fallback-icon" style={{ display: "none" }}>
                <i className="fa-regular fa-clock" style={{ fontSize: "24px" }} aria-hidden="true"></i>
              </div>
            </div>
            <div className="ega-policy-row__text">
              <p className="ega-policy-row__title">
                {"Freeship & thi công tận nơi (Đặt trước 16h00, áp dụng HN và HCM)"}
              </p>
            </div>
            <span className="ega-policy-row__status ega-policy-row__status--pill">
              Có sẵn
            </span>
          </div>
          <div className="ega-policy-row" data-tooltip-item="">
            <div className="ega-policy-row__icon">
              <img loading="lazy" width={24} height={24} src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/policy_product_image_3.webp" onError={(e) => { e.currentTarget.style.display = "none"; (e.currentTarget.nextElementSibling as HTMLElement).style.display = "flex"; }} alt="Trải nghiệm tại showroom" />
              <div className="ega-fallback-icon" style={{ display: "none" }}>
                <i className="fa-regular fa-clock" style={{ fontSize: "24px" }} aria-hidden="true"></i>
              </div>
            </div>
            <div className="ega-policy-row__text">
              <p className="ega-policy-row__title">
                Trải nghiệm tại showroom
              </p>
            </div>
            <portal-opener>
              <button type="button" className="ega-policy-row__status ega-policy-row__status--store" data-portal="#nearest-store">
                <i className="icon fa-solid fa-location-dot" aria-hidden="true"></i>
                {" "}
                <span>
                  Tìm showroom
                </span>
              </button>
            </portal-opener>
          </div>
        </div>
      </div>
    </>
  );
}

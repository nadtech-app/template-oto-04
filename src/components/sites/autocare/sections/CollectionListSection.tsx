import type { CSSProperties } from "react";

export function CollectionListSection() {
  return (
    <>
      <style>{`
.section-collection-list .coll-card {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  background: #f0eeea;
  aspect-ratio: 3/4;
  display: block;
  cursor: pointer;
}

.section-collection-list .coll-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s ease;
}

.section-collection-list .coll-card:hover img {
  transform: scale(1.05);
}

.section-collection-list .coll-card .coll-label {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 2.4rem 1.6rem 1.6rem;
  background: linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%);
  color: #fff;
  font-size: 1.4rem;
  font-weight: 600;
  line-height: 1.3;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.section-collection-list .coll-card .coll-badge {
  position: absolute;
  top: 1.2rem;
  right: 1.2rem;
  background: #f5e642;
  color: #1a1a1a;
  font-size: 1.1rem;
  font-weight: 700;
  border-radius: 50%;
  width: 5.2rem;
  height: 5.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  line-height: 1.2;
}

.section-collection-list .section-heading h2 {
  position: relative;
  display: inline;
}

.collection-slider-wrapper {
  position: relative;
  margin-top: 1rem;
}

/* Cụm nút trước/sau nằm sẵn trong hàng flex \`justify-between\` cạnh tiêu đề, nên
   KHÔNG cần định vị tuyệt đối. Bản cũ dùng position: absolute + top: -5.6rem kéo
   nó lên phía trên \`.container.overflow-hidden\` -> bị cắt hoàn toàn ở MỌI khổ màn
   hình, khách không bao giờ thấy 2 nút này. */
.collection-slider-nav {
  display: flex;
  gap: 0.8rem;
  flex: none;
}

.collection-slider-nav button {
  width: 3.6rem;
  height: 3.6rem;
  border-radius: 50%;
  border: 1px solid var(--color-neutral-100);
  background: var(--color-background);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.collection-slider-nav button:hover {
  background: var(--color-foreground);
  color: #fff;
  border-color: var(--color-foreground);
}

/* Explicit layout for collection items */
.section-collection-list .embla__container {
  display: flex !important;
  flex-wrap: nowrap !important;
}

.section-collection-list .embla__slide {
  flex: 0 0 64% !important; /* ~1.5 items accurately */
  min-width: 0;
}

@media (min-width: 768px) {
  .section-collection-list .embla__slide {
    flex: 0 0 22% !important; /* ~4.5 items accurately */
  }
}

@media (min-width: 1024px) {
  .section-collection-list .embla__slide {
    flex: 0 0 calc(100% / var(--coll-columns, 5)) !important;
  }
}
`}</style>
      <section className="section section-collection-list relative" style={{ "--section-padding": "0", "--section-margin": "64px 0 64px", "--section-padding-mb": "0", "--section-margin-mb": "32px 0 32px", "--coll-columns": "6" } as CSSProperties}>
        <div className="container overflow-hidden md:px-container relative z-[1]">
          <div className="section-card">
            <div className="flex items-center justify-between mb-6 lg:mb-8">
              <div className="heading-bar text-left">
                <h2 className=" heading w-auto ">
                  Khám phá các{" "}
                  <span>
                    bộ sưu tập
                  </span>
                </h2>
              </div>
              <div className="collection-slider-nav flex gap-2" id="coll-nav">
                <button type="button" id="coll-prev" aria-label="Previous">
                  <i className="icon fa-solid fa-chevron-left"></i>
                </button>
                <button type="button" id="coll-next" aria-label="Next">
                  <i className="icon fa-solid fa-chevron-right"></i>
                </button>
              </div>
            </div>
            <div className="collection-slider-wrapper">
              <carousel-slider id="coll-slider" data-wheel-scroll="true">
                <div className="embla" data-embla-options={"{\"align\":\"start\",\"loop\":false,\"containScroll\":\"trimSnaps\"}"}>
                  <div className="embla__viewport">
                    <div className="embla__container flex gap-3 lg:gap-4" style={{ touchAction: "pan-y" }}>
                      <div className="embla__slide">
                        <a href="/collections/cs-ngoai-that-bao-duong" title="Chăm sóc ngoại thất" className="coll-card">
                          <img width={225} height={300} src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/coll_1.webp" alt="Chăm sóc ngoại thất" loading="lazy" />
                          {" "}
                          <span className="coll-label">
                            Chăm sóc ngoại thất
                          </span>
                        </a>
                      </div>
                      <div className="embla__slide">
                        <a href="/collections/bao-ve-danh-bong-son" title="Bảo vệ & đánh bóng sơn" className="coll-card">
                          <img width={225} height={300} src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/coll_2.webp" alt="Bảo vệ & đánh bóng sơn" loading="lazy" />
                          {" "}
                          <span className="coll-label">
                            {"Bảo vệ & đánh bóng sơn"}
                          </span>
                        </a>
                      </div>
                      <div className="embla__slide">
                        <a href="/collections/noi-that-huong-thom" title="Nội thất & hương thơm" className="coll-card">
                          <img width={225} height={300} src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/coll_3.webp" alt="Nội thất & hương thơm" loading="lazy" />
                          {" "}
                          <span className="coll-label">
                            {"Nội thất & hương thơm"}
                          </span>
                        </a>
                      </div>
                      <div className="embla__slide">
                        <a href="/collections/thiet-bi-ho-tro-dien-tu" title="Thiết bị hỗ trợ điện tử" className="coll-card">
                          <img width={225} height={300} src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/coll_4.webp" alt="Thiết bị hỗ trợ điện tử" loading="lazy" />
                          {" "}
                          <span className="coll-label">
                            Thiết bị hỗ trợ điện tử
                          </span>
                        </a>
                      </div>
                      <div className="embla__slide">
                        <a href="/collections/an-toan-lop-xe" title="An toàn & lốp xe" className="coll-card">
                          <img width={225} height={300} src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/coll_5.webp" alt="An toàn & lốp xe" loading="lazy" />
                          {" "}
                          <span className="coll-label">
                            {"An toàn & lốp xe"}
                          </span>
                        </a>
                      </div>
                      <div className="embla__slide">
                        <a href="/collections/phu-kien-dung-cu-ngoai-that" title="Phụ kiện & dụng cụ" className="coll-card">
                          <img width={225} height={300} src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/coll_6.webp" alt="Phụ kiện & dụng cụ" loading="lazy" />
                          {" "}
                          <span className="coll-label">
                            {"Phụ kiện & dụng cụ"}
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="embla__buttons hidden">
                    <button className="embla__button embla__button--prev coll-embla-prev" type="button">
                      <i className="icon fa-solid fa-chevron-left"></i>
                    </button>
                    {" "}
                    <button className="embla__button embla__button--next coll-embla-next" type="button">
                      <i className="icon fa-solid fa-chevron-right"></i>
                    </button>
                  </div>
                </div>
              </carousel-slider>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

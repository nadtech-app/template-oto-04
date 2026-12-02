import type { CSSProperties } from "react";

export function ContactPage() {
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
                Liên hệ EGA AutoCare
              </span>
            </li>
          </ul>
        </div>
      </div>
      <section className="section section-main-contact" style={{ "--section-margin": "0px 0px 40px", "--section-margin-mb": "0px 0px 20px" } as CSSProperties}>
        <div className="container">
          <div className="bg-background rounded-lg p-3 md:p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div>
                <h1 className="section-heading text-h4 font-semibold mb-2">
                  Công ty TNHH EGANY
                </h1>
                <div className="flex gap-1 items-start mb-3">
                  <i className="icon fa-solid fa-location-dot text-neutral-200"></i>
                  <div className="">
                    <p className="text-forground">
                      Địa chỉ
                    </p>
                    <p className="font-semibold">
                      <span>
                        NAD Technologies – nadtech.app
                      </span>
                    </p>
                  </div>
                </div>
                <div className="grid justify-between gap-2">
                  <div className="flex gap-1 items-start">
                    <i className="icon fa-solid fa-phone text-neutral-200"></i>
                    <div className="">
                      <p className="text-forground">
                        Hotline
                      </p>
                      <a className="font-semibold text-primary link" href="tel:0859571638" title="0859.571.638">
                        0859.571.638
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-1 items-start">
                    <i className="icon fa-regular fa-comment-dots text-neutral-200"></i>
                    <div className="">
                      <p className="text-forground">
                        Email
                      </p>
                      <a className="font-semibold link" href="mailto:nad.duyna@gmail.com" title="nad.duyna@gmail.com">
                        nad.duyna@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
                <div className="py-4">
                  <h2 className="section-heading text-h5 font-semibold mb-2">
                    Liên hệ với chúng tôi
                  </h2>
                  <form method="post" action="/postcontact" id="contact" acceptCharset="UTF-8">
                    <input name="FormType" type="hidden" value="contact" />
                    <input name="utf8" type="hidden" value="true" />
                    <input type="hidden" id="Token-f3ce7102ad0f4261bf19ec762a78ef57" name="Token" />
                    <div className="form-signup clearfix">
                      <div className="group_contact space-y-3">
                        <fieldset className="form-group ">
                          <input placeholder="Họ tên*" type="text" className="form-input" required defaultValue="" name="contact[Name]" />
                        </fieldset>
                        <fieldset className="form-group ">
                          <input placeholder="Email*" type="email" pattern={"[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$"} required id="email1" className="form-input" defaultValue="" name="contact[email]" />
                        </fieldset>
                        <fieldset className="form-group ">
                          <input placeholder="Số điện thoại*" type="text" className="form-input" required pattern={"\\d+"} name="contact[Phone]" defaultValue="" />
                        </fieldset>
                        <fieldset className="form-group ">
                          <textarea placeholder="Nhập nội dung*" name="contact[body]" id="comment" className="form-textarea" rows={5} required />
                        </fieldset>
                        <div className="">
                          <button type="submit" className="btn btn--primary font-semibold btn-lienhe">
                            Gửi liên hệ của bạn
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
              <div>
                <div className="">
                  <div id="contact_map" className="map aspect-square">
                    <iframe src="https://www.google.com/maps?q=108%20Tr%E1%BA%A7n%20%C4%90%C3%ACnh%20Xu%2C%20C%E1%BA%A7u%20%C3%94ng%20L%C3%A3nh%2C%20H%E1%BB%93%20Ch%C3%AD%20Minh&output=embed" width={600} height={450} style={{ border: "0" }} allowFullScreen></iframe>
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

import type { CSSProperties } from "react";

export function Footer({ home = false }: { home?: boolean }) {
  return (
    <>
      <div className="mrweb-product-reviews-module"></div>
      {" "}
      <footer>
        <div className="container">
          <div className=" grid md:flex flex-wrap [&>div]:flex_0 [&>div]:shrink-0 flex-cols-custom gap-4 gap-y-6 pt-6 pb-3 md:pt-[var(--spacing-12)] md:pb-[var(--spacing-12)] " style={{ "--desktop-column-width": "calc((100% - (3 * 1.6rem)) / 4)", "--tablet-column-width": "calc((100% - ( 1 * 1.6rem)) / 2 )" } as CSSProperties}>
            <div className="footer-col">
              <a className="footer-logo mb-3 block" href="/" title="logo EGA Autocare">
                <img className="object-contain" loading="lazy" src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/logo-footer.webp" alt="logo EGA Autocare" width={150} height={54} />
              </a>
              <div className="mb-3">
                Nơi hội tụ các thương hiệu chăm sóc xe uy tín, mang đến trải nghiệm mua sắm tiện lợi và chiếc xe luôn như mới.
              </div>
              <div className="mb-3">
                Mã số thuế: 12345678999
              </div>
              <div className="contact-group mb-5">
                <div className="flex gap-1 items-start mb-3">
                  <i className="icon fa-solid fa-location-dot"></i>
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
                <div className="xl:flex flex-wrap grid gap-2" style={{ columnGap: "var(--spacing-8)" }}>
                  <div className="flex gap-1 items-start">
                    <i className="icon fa-solid fa-phone"></i>
                    <div className="">
                      <p className="text-forground">
                        Hotline
                      </p>
                      <a className="font-semibold link" href="tel:0859571638" title="0859.571.638">
                        0859.571.638
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-1 items-start">
                    <i className="icon fa-regular fa-comment-dots"></i>
                    <div className="">
                      <p className="text-forground">
                        Email
                      </p>
                      <a className="font-semibold link" title="nad.duyna@gmail.com" href="mailto:nad.duyna@gmail.com">
                        nad.duyna@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="social-icons">
                <p className="font-semibold mb-3">
                  Mạng xã hội
                </p>
                <div className="flex gap-3">
                  <div className="facebook ">
                    <a href="https://www.facebook.com/Saccapabha" target="_blank" aria-label="Facebook" title="Facebook" className="border border-neutral-50 rounded-sm flex items-center justify-center w-[3.6rem] h-[3.6rem] hover:bg-neutral-50">
                      <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/facebook.webp" width={20} height={20} alt="facebook footer" loading="lazy" />
                    </a>
                  </div>
                  <div className="youtube">
                    <a href="https://nadtech.app/" target="_blank" title="Youtube" aria-label="Youtube" className=" border border-neutral-50 rounded-sm flex items-center justify-center w-[3.6rem] h-[3.6rem] hover:bg-neutral-50">
                      <img src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/youtube.webp" width={20} height={20} alt="youtube footer" loading="lazy" />
                    </a>
                  </div>
                  <div className="tiktok ">
                    <a href="https://nadtech.app/" target="_blank" title="Tiktok" aria-label="Tiktok" className="border border-neutral-50 rounded-sm flex items-center justify-center w-[3.6rem] h-[3.6rem] hover:bg-neutral-50">
                      <i className="fa-brands fa-tiktok" style={{ fontSize: "20px" }} aria-label="tiktok footer" role="img"></i>
                    </a>
                  </div>
                  <div className="instgram ">
                    <a href="https://nadtech.app/" target="_blank" title="Instagram" aria-label="Instagram" className="border border-neutral-50 rounded-sm flex items-center justify-center w-[3.6rem] h-[3.6rem] hover:bg-neutral-50">
                      <i className="fa-brands fa-instagram" style={{ fontSize: "20px" }} aria-label="Instagram" role="img"></i>
                    </a>
                  </div>
                  <div className="instgram ">
                    <a href="https://zalo.me/0859571638" target="_blank" title="Zalo" aria-label="Zalo" className="border border-neutral-50 rounded-sm flex items-center justify-center w-[3.6rem] h-[3.6rem] hover:bg-neutral-50">
                      <i className="fa-solid fa-comment-dots" style={{ fontSize: "20px" }} aria-label="zalo footer" role="img"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="footer-col">
              <details open className="footer-details">
                <summary className="text-base font-semibold mb-2 flex items-center justify-between">
                  Chính sách
                  <i className="icon fa-solid fa-chevron-right inline-block md:hidden"></i>
                </summary>
                <ul className="list-menu space-y-4 list-disc pl-5">
                  <li className="li_menu">
                    <a className="link" href="/" title="Chính sách bảo mật">
                      Chính sách bảo mật
                    </a>
                  </li>
                  <li className="li_menu">
                    <a className="link" href="/" title="Chính sách vận chuyển">
                      Chính sách vận chuyển
                    </a>
                  </li>
                  <li className="li_menu">
                    <a className="link" href="/" title="Chính sách đổi trả">
                      Chính sách đổi trả
                    </a>
                  </li>
                  <li className="li_menu">
                    <a className="link" href="/" title="Quy định sử dụng">
                      Quy định sử dụng
                    </a>
                  </li>
                </ul>
              </details>
            </div>
            <div className="footer-col ">
              <details open className="footer-details">
                <summary className="text-base font-semibold mb-2 flex items-center justify-between">
                  Hỗ trợ khách hàng
                  <i className="icon fa-solid fa-chevron-right inline-block md:hidden"></i>
                </summary>
                <ul className="list-menu space-y-4 list-disc pl-5">
                  <li className="li_menu">
                    <a className="link" href="/" title="Hướng dẫn mua hàng">
                      Hướng dẫn mua hàng
                    </a>
                  </li>
                  <li className="li_menu">
                    <a className="link" href="/" title="Hướng dẫn thanh toán">
                      Hướng dẫn thanh toán
                    </a>
                  </li>
                  <li className="li_menu">
                    <a className="link" href="/" title="Hướng dẫn giao nhận">
                      Hướng dẫn giao nhận
                    </a>
                  </li>
                  <li className="li_menu">
                    <a className="link" href="/" title="Điều khoản dịch vụ">
                      Điều khoản dịch vụ
                    </a>
                  </li>
                </ul>
              </details>
              <div className="mt-6">
                <p className="text-base font-semibold mb-2">
                  Tổng đài hỗ trợ
                </p>
                <ul className=" list-menu space-y-4 list-disc pl-5">
                  <li>
                    <a className="link" href="tel:0859571638" title="Gọi mua hàng: 0859.571.638 (8h-20h)">
                      Gọi mua hàng: 0859.571.638 (8h-20h)
                    </a>
                  </li>
                  <li>
                    <a className="link" href="tel:0859571638" title="Gọi bảo hành: 0859.571.638 (8h-20h)">
                      Gọi bảo hành: 0859.571.638 (8h-20h)
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-col">
              <div className="email-subscribe flex flex-col gap-2">
                <p className="font-semibold">
                  Đăng ký nhận ưu đãi
                </p>
                <p className=" mb-1">
                  Đăng kí để nhận thông tin ưu đãi sớm nhất.
                </p>
                <form id="mc-form" className="newsletter-form flex gap-1 items-center w-full">
                  <div className="flex gap-1 w-full relative">
                    <input type="email" name="email" id="email" className="form-input rounded-full pr-[6rem]" style={{ "--rounded-input": "9999px" } as CSSProperties} placeholder="Email của bạn..." />
                    <button type="submit" className="button_subscribe transition-all duration-300 hover:scale-110 subscribe btn rounded-full shrink-0 absolute right-0 text-background" aria-label="Đăng ký">
                      <i className="icon fa-solid fa-arrow-right"></i>
                    </button>
                  </div>
                </form>
                <div className="mailchimp-alerts mt-2 ">
                  <div className="mailchimp-submitting"></div>
                  <div className="hidden mailchimp-success alert bg-relative rounded-sm text-success my-2 p-2 "></div>
                  <div className="hidden mailchimp-error alert bg-relative rounded-sm text-error my-2 p-2 "></div>
                </div>
              </div>
              <div className="trust-badges mt-6">
                <p className="font-semibold mb-3">
                  PHƯƠNG THỨC THANH TOÁN
                </p>
                <a href="/" title="PHƯƠNG THỨC THANH TOÁN" target="_blank">
                  <img className="h-auto" src="/sites/autocare/mrweb.dktcdn.net/thumb/grande/100/703/182/themes/1157091/assets/footer-trustbadge.webp" alt="PHƯƠNG THỨC THANH TOÁN" width={246} height={44} loading="lazy" />
                </a>
              </div>
              <a href="/_ext/off" title="ZALO MINI APPS" target="_blank">
                <div className="trust-badges mt-6 grid grid-cols-[80px_1fr] gap-3 items-center">
                  <img className="h-auto" src="/sites/autocare/mrweb.dktcdn.net/thumb/medium/100/703/182/themes/1157091/assets/zalo_mini_apps_image.webp" alt="ZALO MINI APPS" width={80} height={80} loading="lazy" />
                  <div className="flex flex-col">
                    <p className="font-semibold">
                      ZALO MINI APPS
                    </p>
                    <p>
                      Quét mã QR để mua hàng nhanh chóng
                    </p>
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className="footer-copyright border-t border-neutral-50 py-3 text-center gap-2 grid gird-cols-1 md:grid-cols-[1fr_auto] items-center">
            <span className="wsp">
              © Bản quyền thuộc về{" "}
              <a href="https://egany.com" rel="nofollow" target="_blank" title="EGANY" className="link font-semibold">
                MrWeb
              </a>
              {" "}| Cung cấp bởi{" "}
              <a className="link font-semibold" title="MrWeb" {...(home ? { href: "/_ext/off", rel: "nofollow", target: "_blank" } : { href: "javascript:;" })}>
                MrWeb
              </a>
            </span>
          </div>
        </div>
        <div style={{ textAlign: "center", padding: "12px 16px", fontSize: "13px", opacity: ".8" }}>
          {"Design & development by NAD"}
        </div>
      </footer>
    </>
  );
}

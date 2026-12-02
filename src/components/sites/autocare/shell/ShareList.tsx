import type { CSSProperties } from "react";

export function ShareList() {
  return (
    <>
      <div className="addThis_listSharing hidden">
        <a href="#" id="back-to-top" className="backtop back-to-top flex items-center justify-center" title="Lên đầu trang">
          <i className="icon fa-solid fa-chevron-up"></i>
        </a>
        <div className="header-box-live mr-1 lg:mr-0 md:hidden block ">
          <button data-mobile-link="https://www.facebook.com/Saccapabha" style={{ "--header-live-color": "#ff0000" } as CSSProperties} className="btn-live">
            <span className="relative z-[1] font-semibold">
              LIVE
            </span>
          </button>
        </div>
        <call-center-group className="addThis_group" style={{ "--color-primary": "#F5A623" } as CSSProperties}>
          <ul className="addThis_listing list-unstyled dnone ">
            <li className="addThis_item">
              <a className="addThis_item--icon" href="tel:0859571638" rel="nofollow">
                <i className="fa-solid fa-phone img-fluid" style={{ fontSize: "44px" }} aria-label="Gọi ngay cho chúng tôi" role="img"></i>
                {" "}
                <span className="tooltip-text">
                  Gọi ngay cho chúng tôi
                </span>
              </a>
            </li>
            <li className="addThis_item">
              <a className="addThis_item--icon" href="https://zalo.me/0859571638" target="_blank" rel="nofollow">
                <i className="fa-solid fa-comment-dots img-fluid" style={{ fontSize: "44px" }} aria-label="Chat với chúng tôi qua Zalo" role="img"></i>
                {" "}
                <span className="tooltip-text">
                  Chat với chúng tôi qua Zalo
                </span>
              </a>
            </li>
            <li className="addThis_item">
              <a className="addThis_item--icon" href="https://www.facebook.com/Saccapabha" target="_blank" rel="nofollow">
                <img className="img-fluid" src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/addthis-messenger.svg" alt="Chat với chúng tôi qua Messenger" loading="lazy" width={44} height={44} />
                {" "}
                <span className="tooltip-text">
                  Chat với chúng tôi qua Messenger
                </span>
              </a>
            </li>
          </ul>
          <div className="addThis_item relative z-[1]" data-toggle="">
            <div className="addThis_item--icon addThis_item--toggle rounded-full">
              <i className="fa-solid fa-headset" style={{ fontSize: "30px" }} aria-label="call-center" role="img"></i>
              {" "}
              <i className="icon fa-solid fa-xmark"></i>
            </div>
          </div>
        </call-center-group>
      </div>
    </>
  );
}

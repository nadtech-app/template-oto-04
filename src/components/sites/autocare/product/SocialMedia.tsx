export function SocialMedia() {
  return (
    <>
      <div className="social-media flex gap-2">
        <div className="social-media__image relative z-[1]">
          <i className="fa-brands fa-tiktok object-cover rounded-full aspect-square" style={{ fontSize: "32px" }} aria-label="EGA AutoCare Tiktok" role="img"></i>
        </div>
        <div className="flex flex-col gap-1 relative z-[1] items-start">
          <div className="social-media__title font-semibold text-h6">
            EGA AutoCare Tiktok
          </div>
          <a href="https://seller-vn.tiktok.com/account/register?channel=mrweb_TSP" title="Kết nối với chúng tôi" target="_blank" className="text-xs text-gray-500 hover:text-black underline">
            Kết nối với chúng tôi
          </a>
        </div>
      </div>
    </>
  );
}

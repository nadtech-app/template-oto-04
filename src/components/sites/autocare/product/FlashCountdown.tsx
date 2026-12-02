export function FlashCountdown() {
  return (
    <>
      <countdown-timer data-id="section-flashsale-0" data-countdown-type="hours" data-start-date="04/12/2025" data-start-time="08:00:00" data-end-time="23:59:59" data-week="0,1,2,3,4,5,6">
        <div className="flashsale__countdown-timer flashsale__countdown-wrapper flex items-center gap-2 md:gap-5 lg:w-auto w-full justify-center">
          <span className="flashsale__countdown-label text-center hidden" data-label="not-started">
            Chương trình sẽ bắt đầu sau
          </span>
          <span className="flashsale__countdown-label text-center hidden" data-label="ongoing">
            Ưu đãi sẽ kết thúc sau:
          </span>
          <span className="flashsale__countdown-label text-center hidden" data-label="ended">
            Chương trình đã kết thúc
          </span>
          <div className="flashsale__countdown hidden"></div>
        </div>
      </countdown-timer>
    </>
  );
}

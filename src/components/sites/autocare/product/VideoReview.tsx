"use client";
import type { CSSProperties } from "react";

export function VideoReview({ alt }: { alt: string }) {
  return (
    <>
      <div className="section-product-video-review pvr--landscape pvr-embed mt-6 mb-6" style={{ "--pvr-cols": "4" } as CSSProperties}>
        <h3 className="section-heading text-base md:text-h5 font-bold m-0 mb-4">
          Xem sản phẩm thực tế
        </h3>
        <div className="video-list text-foreground">
          <video-review>
            <carousel-slider>
              <div className="embla relative">
                <div className="embla__viewport">
                  <div className="embla__container -ml-4">
                    <div className="embla__slide pvr-slide pl-4 link group">
                      <div className="review-video__item relative cursor-pointer" data-video-url="https://www.youtube.com/watch?v=urFiptH2EM4" data-index="0">
                        <div className="pvr-thumb relative rounded-xl overflow-hidden">
                          <img src="//img.youtube.com/vi/urFiptH2EM4/maxresdefault.jpg" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "//img.youtube.com/vi/urFiptH2EM4/hqdefault.jpg"; }} className="w-full h-full object-cover" loading="lazy" alt={`${alt} - video 1`} width={480} height={853} />
                          <div className="video-icon absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 z-10">
                            <span className="ega-video-play">
                              <i className="icon fa-solid fa-play"></i>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="embla__slide pvr-slide pl-4 link group">
                      <div className="review-video__item relative cursor-pointer" data-video-url="https://www.youtube.com/watch?v=wcu2rEztSv4" data-index="1">
                        <div className="pvr-thumb relative rounded-xl overflow-hidden">
                          <img src="//img.youtube.com/vi/wcu2rEztSv4/maxresdefault.jpg" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "//img.youtube.com/vi/wcu2rEztSv4/hqdefault.jpg"; }} className="w-full h-full object-cover" loading="lazy" alt={`${alt} - video 2`} width={480} height={853} />
                          <div className="video-icon absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 z-10">
                            <span className="ega-video-play">
                              <i className="icon fa-solid fa-play"></i>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="embla__slide pvr-slide pl-4 link group">
                      <div className="review-video__item relative cursor-pointer" data-video-url="https://www.youtube.com/watch?v=LW8ShwnSyes" data-index="2">
                        <div className="pvr-thumb relative rounded-xl overflow-hidden">
                          <img src="//img.youtube.com/vi/LW8ShwnSyes/maxresdefault.jpg" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "//img.youtube.com/vi/LW8ShwnSyes/hqdefault.jpg"; }} className="w-full h-full object-cover" loading="lazy" alt={`${alt} - video 3`} width={480} height={853} />
                          <div className="video-icon absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 z-10">
                            <span className="ega-video-play">
                              <i className="icon fa-solid fa-play"></i>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="embla__slide pvr-slide pl-4 link group">
                      <div className="review-video__item relative cursor-pointer" data-video-url="https://www.youtube.com/watch?v=it3u5mQQED0" data-index="3">
                        <div className="pvr-thumb relative rounded-xl overflow-hidden">
                          <img src="//img.youtube.com/vi/it3u5mQQED0/maxresdefault.jpg" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "//img.youtube.com/vi/it3u5mQQED0/hqdefault.jpg"; }} className="w-full h-full object-cover" loading="lazy" alt={`${alt} - video 4`} width={480} height={853} />
                          <div className="video-icon absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 z-10">
                            <span className="ega-video-play">
                              <i className="icon fa-solid fa-play"></i>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="embla__slide pvr-slide pl-4 link group">
                      <div className="review-video__item relative cursor-pointer" data-video-url="https://www.youtube.com/watch?v=lJcigfTDWV8" data-index="4">
                        <div className="pvr-thumb relative rounded-xl overflow-hidden">
                          <img src="//img.youtube.com/vi/lJcigfTDWV8/maxresdefault.jpg" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "//img.youtube.com/vi/lJcigfTDWV8/hqdefault.jpg"; }} className="w-full h-full object-cover" loading="lazy" alt={`${alt} - video 5`} width={480} height={853} />
                          <div className="video-icon absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 z-10">
                            <span className="ega-video-play">
                              <i className="icon fa-solid fa-play"></i>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="embla__buttons">
                  <button className="embla__button embla__button--prev" type="button">
                    <i className="icon fa-solid fa-chevron-left"></i>
                  </button>
                  {" "}
                  <button className="embla__button embla__button--next" type="button">
                    <i className="icon fa-solid fa-chevron-right"></i>
                  </button>
                </div>
              </div>
            </carousel-slider>
          </video-review>
        </div>
      </div>
    </>
  );
}

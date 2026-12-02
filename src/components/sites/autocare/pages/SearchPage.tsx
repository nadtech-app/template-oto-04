import type { CSSProperties } from "react";

export function SearchPage() {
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
                Tìm kiếm
              </span>
            </li>
          </ul>
        </div>
      </div>
      <section className="section section-main-search" style={{ "--section-margin": "0px 0px 40px", "--section-margin-mb": "0px 0px 20px" } as CSSProperties}>
        <div className="container">
          <div className="bg-background rounded-lg px-3 py-4 md:p-6 mb-2 text-center">
            <div className="grid grid-cols-1 lg:grid-cols-custom justify-center gap-gutter" style={{ "--grid-col": "80%" } as CSSProperties}>
              <div className="bg-background rounded px-3 py-4 md:p-6 mb-6 text-center">
                <h1 className="section-heading text-h4 font-semibold mb-2">
                  Nhập từ khóa để tìm kiếm sản phẩm
                </h1>
                <div className="search-bar mx-auto mt-5" style={{ "--search-button-size": "4.4rem", maxWidth: "60rem" } as CSSProperties}>
                  <form action="/search" method="get" className="m-0 flex bg-background pl-5 p-1 rounded items-center relative border border-[var(--color-search)]" role="search">
                    <input type="text" name="query" defaultValue="" autoComplete="off" className="border-0 bg-transparent focus:ring-transparent p-0 w-full text-base text-foreground" required placeholder="Tìm theo tên sản phẩm..." />
                    <input type="hidden" name="type" value="product" />
                    <button type="submit" aria-label="search" className="search-button btn rounded flex items-center justify-center text-foreground bg-[var(--color-search)] text-white">
                      <i className="icon fa-solid fa-magnifying-glass"></i>
                    </button>
                  </form>
                </div>
                <p className=" mt-5 text-error">
                  Không tìm thấy bất kỳ kết quả nào với từ khóa {"\"zzqq\"."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

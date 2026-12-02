import type { CSSProperties } from "react";
import { Breadcrumbs } from "@/components/sites/autocare/sections/Breadcrumbs";
import { BlogSidebar } from "@/components/sites/autocare/blog/BlogSidebar";
import { ArticleMediaCard } from "@/components/sites/autocare/blog/ArticleMediaCard";
import { articlesContent } from "@/content/articles";
import { article, articles } from "@/lib/articles";

const LOGO = "/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/logo.webp";
const SHARE = "share-group__item hover:bg-neutral-50 p-2 border border-neutral-50 rounded-full w-[3.6rem] h-[3.6rem] flex items-center justify-center";
const ICON = { fontSize: "20px" };

export function ArticlePage({ slug }: { slug: string }) {
  const a = article(slug);
  const href = `/${a.slug}`;
  const Content = articlesContent[a.slug];
  const related = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <>
      <Breadcrumbs items={[{ label: "Tin tức", href: "/tin-tuc" }, { label: a.title }]} />
      <section className="section main-article " style={{ "--section-margin": "0px 0px 40px", "--section-margin-mb": "0px 0px 20px" } as CSSProperties}>
        <div className="container md:px-gutter article-wraper " itemScope itemType="https://schema.org/Article">
          <meta itemProp="mainEntityOfPage" content={href} />
          <meta itemProp="description" content={a.description} />
          <meta itemProp="author" content={a.author} />
          <meta itemProp="headline" content={a.title} />
          <meta itemProp="image" content={`https:${a.image}`} />
          <meta itemProp="datePublished" content={a.datePublished} />
          <meta itemProp="dateModified" content={a.dateModified} />
          <div itemProp="publisher" itemScope itemType="https://schema.org/Organization">
            <div itemProp="logo" itemScope itemType="https://schema.org/ImageObject">
              <img loading="lazy" className="hidden" src={LOGO} alt="EGA Autocare" />
              <meta itemProp="url" content={LOGO} />
              <meta itemProp="width" content="400" />
              <meta itemProp="height" content="60" />
            </div>
            <meta itemProp="name" content="EGA Autocare" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[9fr_3fr] gap-0 md:gap-12">
            <div className="w-full">
              <div className=" ">
                <h1 className="section-heading text-h4 font-semibold mb-2 break-words">{a.title}</h1>
                <div className="flex items-center justify-between mb-5 flex-wrap">
                  <div className="cart-article__date text-neutral-200 flex gap-1 items-center whitespace-nowrap">
                    <i className="icon fa-regular fa-calendar leading-none inline-flex items-center"></i>
                    <span>{a.date}</span>
                  </div>
                  <div>
                    <select name="text-size" id="text-size" aria-label="kích cỡ chữ" className="form-select bg-white rounded border-neutral-50">
                      <option value="small">Cỡ chữ nhỏ</option>
                      <option value="large">Cỡ chữ lớn</option>
                    </select>
                  </div>
                </div>
                <div className="toc-wrapper mt-5 mb-5 px-3 py-3 border border-neutral-50 rounded-sm ">
                  <div className="toc-title mb-2 open font-semibold uppercase">
                    Nội dung bài viết <i className="icon fa-solid fa-chevron-right"></i>
                  </div>
                  <div className="js-toc"></div>
                </div>
                <div className="article-content js-toc-content ">
                  <div className="rte" id="ega-uti-editable-content" data-platform="mrweb" data-id={a.id} data-blog-id={a.blogId}>
                    <div className="prose text-base w-full max-w-full content ">
                      <Content />
                    </div>
                  </div>
                </div>
                <div className="my-5 article-share">
                  <div className="flex items-center gap-3">
                    <p className="text-xs font-bold uppercase text-gray-400">Chia sẻ</p>
                    <div className="share-group__list flex gap-3">
                      <a title="facebook-share" className={`${SHARE} facebook`} target="_blank" href={`http://www.facebook.com/sharer.php?u=${href}`}>
                        <i className="fa-brands fa-square-facebook object-contain" style={ICON} aria-label="facebook" role="img"></i>
                      </a>
                      <a title="messenger-share" className={`${SHARE.replace("hover:bg-neutral-50", "hover:bg-neutral-50 messenger")} lg:hidden`} target="_blank" href={`fb-messenger://share/?link=${href}`}>
                        <i className="fa-brands fa-facebook-messenger object-contain" style={ICON} aria-label="messenger" role="img"></i>
                      </a>
                      <a title="pinterest-share" className={`${SHARE.replace("hover:bg-neutral-50", "hover:bg-neutral-50 pinterest")} `} target="_blank" href="https://nadtech.app/">
                        <i className="fa-brands fa-square-pinterest object-contain" style={ICON} aria-label="pinterest" role="img"></i>
                      </a>
                      <a title="twitter-share" className={`${SHARE.replace("hover:bg-neutral-50", "hover:bg-neutral-50 twitter")} `} target="_blank" href="https://nadtech.app/">
                        <i className="fa-brands fa-square-x-twitter object-contain" style={ICON} aria-label="twitter" role="img"></i>
                      </a>
                      <share-button className={`${SHARE.replace("hover:bg-neutral-50", "hover:bg-neutral-50 twitter")} cursor-pointer `}>
                        <i className="fa-solid fa-share-nodes object-contain" style={ICON} aria-label="share" role="img"></i>
                      </share-button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="blog-sidebar w-full ml-auto xl:max-w-[32rem]">
              <BlogSidebar />
              <aside className="bg-background mt-5 h-auto z-10 relative flex flex-col rounded-sm">
                <div className="blog-aside aside-item blog-aside-article aside-item py-5 px-5 border border-neutral-50 rounded-lg">
                  <div className="aside-title">
                    <h2 className="title-head margin-top-0 text-base font-semibold mb-4 border-b pb-2 border-neutral-50">
                      <span>
                        <a className="link" href="/tin-tuc" title="BÀI VIẾT LIÊN QUAN">BÀI VIẾT LIÊN QUAN</a>
                      </span>
                    </h2>
                  </div>
                  <div className="aside-content-article aside-content margin-top-0">
                    <div className="blog-image-list space-y-4 ">
                      {related.map((r) => <ArticleMediaCard key={r.slug} a={r} />)}
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
      <div id="fixed-toc" className="fixed-toc">
        <button className="btn rounded-sm toc-toggle-btn hamburger-button gap-1 flex flex-col items-center justify-center">
          <span className="block h-[2px] w-5 bg-primary"></span>
          <span className="block h-[2px] w-5 bg-primary"></span>
          <span className="block h-[2px] w-5 bg-primary"></span>
        </button>
        <div className="fixed-toc-content ">
          <div className="toc-title mb-2 open font-weight-bold">
            Nội dung bài viết{" "}
            <span className="toc-toggle-btn toc-toggle-btn ml-auto mb-2">
              <i className="icon fa-solid fa-xmark"></i>
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

import type { CSSProperties } from "react";
import { Breadcrumbs, type Crumb } from "@/components/sites/autocare/sections/Breadcrumbs";
import { BlogSidebar } from "@/components/sites/autocare/blog/BlogSidebar";
import { ArticleCard } from "@/components/sites/autocare/blog/ArticleCard";
import { Pagination } from "@/components/sites/autocare/collection/Pagination";
import { articles, articleTags } from "@/lib/articles";

const PER_PAGE = 8;

// path: "tin-tuc", "blogs/tin-tuc", "blogs/all" or "blogs/all/tagged/<tag>".
export function BlogPage({ path }: { path: string }) {
  const tag = path.match(/^blogs\/all\/tagged\/(.+)$/)?.[1];
  const list = tag ? articles.filter((a) => a.tags.includes(tag)) : articles;
  const pages = Math.ceil(list.length / PER_PAGE);
  const all = path === "blogs/all" || !!tag;
  const crumbs: Crumb[] = tag ? [{ label: "Tất cả tin tức", href: "/blogs/all" }, { label: articleTags[tag] }] : [{ label: all ? "Tất cả tin tức" : "Tin tức" }];
  return (
    <>
      <Breadcrumbs items={crumbs} />
      <section className="section section-main-blog" style={{ "--section-margin": "0px 0px 40px", "--section-margin-mb": "0px 0px 20px" } as CSSProperties}>
        <div className="container">
          <div className="blog-layout blog-layout--sidebar grid grid-cols-1 lg:grid-cols-[9fr_3fr] xl:grid-cols-[10fr_2fr] gap-4 md:gap-12 ">
            <div>
              <div className=" text-center md:text-left">
                <h1 className="heading font-semibold text-secondary">{all ? "Tất cả tin tức" : "Tin tức & cẩm nang chăm sóc xe — EGA AutoCare"}</h1>
              </div>
              <div className="article-list">
                <div className="blog-article-grid grid grid-cols-2 xl:grid-cols-4 lg:grid-cols-3 gap-4 lg:gap-6 mt-2 ">
                  {list.slice(0, PER_PAGE).map((a) => <ArticleCard key={a.slug} a={a} />)}
                  {pages > 1 && (
                    <div className="mt-6" style={{ gridColumn: "1 / -1" }}>
                      <Pagination pages={pages} base={`/${path}`} navClass="" />
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="blog-sidebar w-full ml-auto xl:max-w-[32rem]">
              <BlogSidebar />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

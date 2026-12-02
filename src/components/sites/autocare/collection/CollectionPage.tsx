import type { CSSProperties } from "react";
import { ProductCard } from "@/components/sites/autocare/ProductCard";
import { Breadcrumbs } from "@/components/sites/autocare/sections/Breadcrumbs";
import { CouponsSection } from "@/components/sites/autocare/sections/CouponsSection";
import { CollectionListSection } from "@/components/sites/autocare/sections/CollectionListSection";
import { Pagination } from "@/components/sites/autocare/collection/Pagination";
import { collection, handleize, product } from "@/lib/catalog";

const PRICES: [id: string, label: string, value: string][] = [
  ["lower-1000000", "Giá dưới 1.000.000₫", "0:1000000"],
  ["1000000-2000000", "1.000.000₫ - 2.000.000₫", "1000000:2000000"],
  ["2000000-3000000", "2.000.000₫ - 3.000.000₫", "2000000:3000000"],
  ["3000000-5000000", "3.000.000₫ - 5.000.000₫", "3000000:5000000"],
  ["5000000-7000000", "5.000.000₫ - 7.000.000₫", "5000000:7000000"],
  ["7000000-10000000", "7.000.000₫ - 10.000.000₫", "7000000:10000000"],
  ["upper-10000000", "Giá trên 10.000.000₫", "10000000:max"],
];
const TAGS = ["Flash Sale", "Giao Nhanh 24h", "Chính hãng", "Ngoại nhập", "Xả kho"];
const VISIBLE = 5; // the theme folds the rest of a facet behind "Xem thêm"

type Facet = { key: string; title: string; order: string; group: string; field: string; name: string; items: string[]; fold?: boolean; trail?: string };

function FacetGroup({ f }: { f: Facet }) {
  return (
    <aside className={`aside-item filter-${f.key} md:py-5 py-4${f.trail ?? ""}`} style={{ order: f.order }}>
      <div className="aside-title">
        <h2 className="title-head margin-top-0 text-base font-semibold mb-3">{f.title}</h2>
      </div>
      <div className="aside-content filter-group">
        <ul className="space-y-3">
          {f.items.map((v, i) => {
            const id = `filter-${f.key}-${handleize(v)}`;
            return (
              <li key={v} className={`filter-item link filter-item--check-box ${f.fold && i >= VISIBLE ? "overflow-item " : ""}`}>
                <label className="custom-checkbox cursor-pointer flex gap-2 items-center" htmlFor={id}>
                  <input type="checkbox" className="form-checkbox" id={id} data-group={f.group} data-field={f.field} data-value={v} value={v} data-operator="OR" name={f.name} /> {v}
                </label>
              </li>
            );
          })}
          {f.fold && f.items.length > VISIBLE && (
            <li className="filter-item-toggle link text-secondary font-semibold cursor-pointer flex items-center pl-[var(--spacing-6-5)] gap-2 ">
              Xem thêm <i className="icon fa-solid fa-chevron-down"></i>
            </li>
          )}
        </ul>
      </div>
    </aside>
  );
}

export function CollectionPage({ handle }: { handle: string }) {
  const c = collection(handle);
  const facets: Facet[] = [
    ...(c.vendors.length ? [{ key: "vendor", title: "Hãng sản xuất", order: "2", group: "PRODUCT_VENDOR", field: "vendor.filter_key", name: "vendor", items: c.vendors, fold: true }] : []),
    ...(c.types.length ? [{ key: "type", title: "Loại sản phẩm", order: "3", group: "PRODUCT_TYPE", field: "type.filter_key", name: "type", items: c.types, fold: true, trail: " " }] : []),
    { key: "tag1", title: "Tags", order: "4", group: "PRODUCT_TAG", field: "tag.key", name: "tag-Tags", items: TAGS },
  ];
  return (
    <>
      <Breadcrumbs items={[{ label: c.title }]} />
      <section className="section section-collection-banner">
        {c.banner && (
          <div className="collection_banner mb-4 md:mb-6 text-center">
            <a className="banner" href="/collections/all" title="banner all">
              <picture>
                <source media="(max-width: 767px)" srcSet="/sites/autocare/mrweb.dktcdn.net/thumb/large/100/703/182/themes/1157091/assets/collection_main_banner.webp" />
                <img className="w-full" src="/sites/autocare/mrweb.dktcdn.net/100/703/182/themes/1157091/assets/collection_main_banner.webp" width={1920} height={640} alt="banner all" loading="eager" fetchPriority="high" />
              </picture>
            </a>
          </div>
        )}
      </section>
      <CouponsSection />
      <section className="section" id={`product-list-${c.id}`} style={{ "--section-margin": "32px 0 32px 0", "--section-margin-mb": "32px 0 32px 0" } as CSSProperties}>
        <div className="container">
          <div className="grid grid-cols-1 xl:grid-cols-[3fr_9fr] lg:gap-6">
            <facet-drawer data-collection={c.id}>
              <div className="collection-filter h-full dnone xl:block ">
                <div className="facet-overlay absolute z-0 w-full h-full inset-x-0 xl:hidden bg-[rgba(0,0,0,0.5)]" data-toggle-facet=""></div>
                <div className="facet-inner overflow-auto bg-background h-full xl:h-auto px-5 md:rounded-sm max-w-[32rem] z-10 relative ml-auto lg:mr-auto lg:ml-0">
                  <form className="facet-form">
                    <div className="filter-container flex flex-col rounded-sm bg-neutral-50 ">
                      <div className="facet-header xl:hidden flex justify-center items-center md:py-5 py-4 bg-background relative">
                        <button type="button" data-toggle-facet="" className="absolute left-0 btn border border-neutral-50 rounded-full p-1 inline-flex items-center justify-center w-[3.6rem] h-[3.6rem]">
                          <i className="icon fa-solid fa-arrow-left"></i>
                        </button>
                        <div>
                          Lọc{" "}
                          <span className="filter-count w-5 h-5 md:w-6 md:h-6 inline-flex items-center justify-center bg-[var(--color-primary)] text-white rounded-full ml-1">0</span>
                        </div>
                      </div>
                      <aside className="aside-item filter-price md:py-5 py-4" style={{ order: "1" }}>
                        <div className="aside-title">
                          <h2 className="title-head margin-top-0 text-base font-semibold mb-3">Giá</h2>
                        </div>
                        <div className="aside-content filter-group">
                          <ul className="space-y-3">
                            {PRICES.map(([id, label, value]) => (
                              <li key={id} className="filter-item filter-item--check-box link">
                                <label className="custom-radio cursor-pointer flex gap-2 items-center" htmlFor={`filter-${id}`}>
                                  <input className="form-radio" name="price_min" type="radio" id={`filter-${id}`} data-group="price" data-field="price_min" data-value={label} value={value} data-operator="OR" /> {label}
                                </label>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </aside>
                      {facets.map((f) => <FacetGroup key={f.key} f={f} />)}
                    </div>
                  </form>
                </div>
              </div>
            </facet-drawer>
            <div className="">
              <div className=" mb-2 py-3 flex flex-wrap items-center gap-3">
                <h1 className="heading mb-6">{c.title}</h1>
                <div className="flex text-xs w-full md:w-auto md:text-base md:gap-6 items-center justify-between md:ml-auto md:rounded-0 rounded-sm md:p-0 ">
                  <button className="btn flex xl:hidden gap-1 bg-white border border-neutral-50 items-center" type="button" data-toggle-facet="">
                    <i className="fa-solid fa-sliders icon w-4" aria-hidden="true"></i> Lọc{" "}
                    <span className="filter-count w-5 h-5 md:w-6 md:h-6 inline-flex items-center justify-center bg-[#EE1926] text-white rounded-full ml-1">0</span>
                  </button>
                  <div className="sort-mobile whitespace-nowrap flex items-center gap-2 ml-auto">
                    <label htmlFor="sort-mobile" className="labbel text-neutral-300">Sắp xếp</label>{" "}
                    <sort-by data-collection={c.id}>
                      <select defaultValue={c.sort === null ? undefined : "created_on:desc"} name="sort_by" id="sort-mobile" className="form-select bg-white rounded border-neutral-50">
                        <option value="manual">Mặc định</option>
                        <option value="name:asc">Tên A → Z</option>
                        <option value="name:desc">Tên Z → A</option>
                        <option value="price_min:asc">Giá tăng dần</option>
                        <option value="price_min:desc">Giá giảm dần</option>
                        <option value="created_on:desc">Mới nhất</option>
                        <option value="created_on:asc">Cũ nhất</option>
                      </select>
                    </sort-by>
                  </div>
                </div>
                <div className="filter-items overflow-hidden md:order-last flex-[0_0_100%]"></div>
              </div>
              <div className="product-list">
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 mt-2 ">
                  {c.products.length === 0 && (
                    <div className="bg-background p-4 rouded-sm" style={{ gridColumn: "1 / -1" }}>Sản phẩm đang được cập nhật</div>
                  )}
                  {c.products.map((slug) => <ProductCard key={slug} p={product(slug)} lazy />)}
                  <div className="mt-6 lg:pt-6" style={{ gridColumn: "1 / -1" }}>
                    {c.pages && <Pagination pages={c.pages} />}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CollectionListSection />
    </>
  );
}

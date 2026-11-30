import Link from "next/link";
import { itemAt, site } from "@/components/sites/autocare/data";
import { ItemGrid, PageFrame, SearchForm } from "@/components/sites/autocare/storefront";

export const metadata = { title: "Tìm kiếm" };

function searchable(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replaceAll("đ", "d");
}

export default async function Search({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const words = searchable(query).split(/\s+/).filter(Boolean);
  const matches = [...site.products, ...site.services].filter((path) => {
    const item = itemAt(path);
    const haystack = searchable(`${item?.title} ${item?.brand} ${item?.short} ${item?.description}`);
    return words.every((word) => haystack.includes(word));
  });
  return <PageFrame title="Tìm kiếm sản phẩm và dịch vụ">
    <SearchForm query={query} />
    {query ? <>
      <p className="my-6" role="status">{matches.length} kết quả cho “{query}”</p>
      {matches.length > 0 ? <ItemGrid paths={matches} /> : <p>Thử một từ khóa khác.</p>}
    </> : <nav className="category-links mt-6" aria-label="Gợi ý tìm kiếm">
      {["Rửa xe", "Phủ ceramic", "Dán phim cách nhiệt", "Detailing nội thất", "Đánh bóng sơn"].map((term) => <Link key={term} href={`/search?q=${encodeURIComponent(term)}`}>{term}</Link>)}
    </nav>}
  </PageFrame>;
}

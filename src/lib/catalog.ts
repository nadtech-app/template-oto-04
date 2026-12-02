import products from "@/data/products.json";
import collectionsData from "@/data/collections.json";

export type Product = {
  id: string; slug: string; title: string; vendor?: string; compareType: string; images: string[];
  promoTag?: { label: string; style: Record<string, string> };
  sale?: string; price?: string; comparePrice?: string;
  action?: "addtocart" | "detail" | "booking"; variantId?: string;
  /** Only for products that have their own page. */
  detail?: ProductDetail;
};

export type ProductDetail = {
  crumb?: { href: string; label: string };
  gallery: string[]; sku: string; short?: string; ev?: boolean;
  flash?: { maxQty: string; realQty: string; managed?: boolean };
  /** `tiers` turns an option into the theme's combo cards (one per value). */
  options: { name: string; handle: string; values: string[]; selected: number; tiers?: { badge: string; price: string; unitPrice?: string }[] }[];
  variantId: string; sizeChart?: boolean;
  process?: { heading: string; steps: { title: string; desc: string }[]; warranty: string };
  beforeAfter?: { before: string; after: string }[];
};

const bySlug = new Map((products as Product[]).map((p) => [p.slug, p]));

export function product(slug: string): Product {
  const p = bySlug.get(slug);
  if (!p) throw new Error(`unknown product ${slug}`);
  return p;
}

export type Collection = {
  handle: string; id: string; title: string; vendors: string[]; types: string[]; products: string[];
  pages?: number; banner?: boolean;
  /** null: no sort option preselected (the "all" listing). */
  sort?: null;
};

export const collections = collectionsData as Collection[];
const byHandle = new Map(collections.map((c) => [c.handle, c]));

export function collection(handle: string): Collection {
  const c = byHandle.get(handle);
  if (!c) throw new Error(`unknown collection ${handle}`);
  return c;
}

/** Vietnamese-aware handle, as the source theme builds filter ids ("Chăm sóc lốp & Vành" → "cham-soc-lop-vanh"). */
export const handleize = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

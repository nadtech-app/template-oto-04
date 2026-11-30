import json from "@/data/autocare.json";

export type PhotoPair = { title: string; before: string; after: string };
export type Video = { title: string; image: string; url: string };
export type Step = { title: string; text: string; image: string };
export type Item = {
  title: string;
  description: string;
  kind: "product" | "service";
  short: string;
  price: string;
  oldPrice: string;
  brand: string;
  gallery: string[];
  body: string;
  tabs: { title: string; body: string }[];
  videos: Video[];
  compare: PhotoPair[];
  related: string[];
  process?: Step[];
};
type Post = {
  title: string;
  kind: "post";
  description: string;
  image: string;
  date: string;
  body: string;
};
type Listing = {
  title: string;
  description: string;
  items: string[];
} & (
  | { kind: "catalog"; image: string; related: { path: string; title: string }[]; serviceCatalog: boolean }
  | { kind: "blog" }
);
export type Route = Item | Post | Listing | {
  title: string;
  description: string;
} & (
  | { kind: "pricing"; tables: { title: string; body: string }[] }
  | { kind: "info"; body: string }
  | { kind: "contact" | "cart" | "search" }
);
export const site = json;
export const pages: Record<string, Route> = json.pages as Record<string, Route>;

export function itemAt(path: string) {
  const page = pages[path];
  return page?.kind === "product" || page?.kind === "service" ? page : undefined;
}

export function bookingLink(service = "") {
  return "/lien-he?" + new URLSearchParams(service ? { dichVu: service } : { datLich: "1" }) + "#dat-lich";
}

export function priceValue(price: string) {
  return Number(price.replace(/[^\d]/g, ""));
}

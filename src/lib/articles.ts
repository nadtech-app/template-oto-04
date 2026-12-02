import data from "@/data/articles.json";

export type Article = (typeof data.articles)[number];

export const articles: Article[] = data.articles;
export const articleTags: Record<string, string> = data.tags;

export function article(slug: string): Article {
  const a = articles.find((x) => x.slug === slug);
  if (!a) throw new Error(`unknown article ${slug}`);
  return a;
}

// Theme's thumbnail for an article image.
export const thumb = (src: string) => src.replace("/100/", "/thumb/large/100/");

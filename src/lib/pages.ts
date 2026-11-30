import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

export type ThemeScript = { src?: string; code?: string };
export type Page = {
  slug: string[]; type: string; title: string; description: string; bodyClass: string;
  styles: string[]; inlineCss: string; scripts: ThemeScript[]; body: string;
};

const dir = path.join(process.cwd(), "src/data/pages");

export async function getPage(slug: string[] = []): Promise<Page | null> {
  const name = slug.map(decodeURIComponent).join("__") || "index";
  if (!/^[\w-]+$/.test(name)) return null;
  return JSON.parse(await readFile(path.join(dir, `${name}.json`), "utf8").catch(() => "null"));
}

export async function listSlugs(): Promise<string[][]> {
  return (await readdir(dir)).filter((f) => f !== "index.json").map((f) => f.replace(/\.json$/, "").split("__"));
}

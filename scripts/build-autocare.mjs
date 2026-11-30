// Usage: node scripts/build-autocare.mjs <raw-html-dir>
// Turns crawled HTML (from the clone-website crawl.mjs) into src/data/pages/*.json,
// downloads every same-origin /assets/ file into public/sites/autocare (images -> WebP q80)
// and swaps the source contact details for NAD's.
import { readdir, readFile, writeFile, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ORIGIN = "https://ega-autocare.rocker.vn";
const PUB = "/sites/autocare";
const [rawDir] = process.argv.slice(2);
if (!rawDir) throw new Error("usage: build-autocare.mjs <raw-html-dir>");

const CONTACT = [
  [/0981[ .]?427[ .]?229/g, (m) => (m.includes(".") ? "0859.571.638" : "0859571638")],
  [/hello@mrweb\.vn/g, "nad.duyna@gmail.com"],
  [/https?:\/\/(www\.)?facebook\.com\/mrweb\.thietkewebsite\/?|https:\/\/fb\.watch\/t6bCpir7ve\/?/g, "https://www.facebook.com/Saccapabha"],
  [/https:\/\/www\.youtube\.com\/@mrwebvn|https:\/\/www\.instagram\.com\/mrweb\.vn\/?/g, "https://nadtech.app/"],
  [/108 Trần Đình Xu, Cầu Ông Lãnh, Hồ Chí Minh/g, "NAD Technologies – nadtech.app"],
  [/mrweb\.vn/gi, "nadtech.app"],
];
const IMG_EXT = /\.(jpe?g|png|gif|webp|avif|bmp)$/i;
const ASSET = /\/assets\/[^"'\s)<>,\\]+/g;
const CREDIT = `<div style="text-align:center;padding:12px 16px;font-size:13px;opacity:.8">Design &amp; development by NAD</div>`;

const files = (await readdir(rawDir)).filter((f) => f.endsWith(".html"));
const pages = [];
let products = 0;
for (const f of files.sort()) {
  const html = await readFile(path.join(rawDir, f), "utf8");
  const type = html.match(/<body[^>]*class="ega-theme\s*([^"\s]*)/)?.[1] ?? "";
  if (type === "product" && ++products > 10) continue; // shortcut: first 10 products by filename; services (product.service) all kept
  pages.push({ f, type, html });
}

const assets = new Set();
const localPath = (p) => {
  const clean = p.split("?")[0].replace(/^\/assets\//, "");
  return `${PUB}/${clean.replace(IMG_EXT, ".webp")}`;
};
const rewrite = (s) => {
  s = s.replace(ASSET, (u) => (assets.add(u.split("?")[0]), localPath(u)));
  for (const [re, to] of CONTACT) s = s.replace(re, to);
  return s;
};

await rm("src/data/pages", { recursive: true, force: true });
await mkdir("src/data/pages", { recursive: true });
for (const { f, type, html } of pages) {
  const head = html.slice(0, html.indexOf("<body"));
  const bodyOpen = html.indexOf(">", html.indexOf("<body")) + 1;
  let body = html.slice(bodyOpen, html.lastIndexOf("</body>"));
  const scripts = [];
  for (const [, attrs, code] of (head + body).matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/type=["'](application\/ld\+json|text\/template|text\/html)/.test(attrs)) continue;
    const src = attrs.match(/src=["']\s*([^"'\s]+)/)?.[1];
    if (src && !src.startsWith("/assets/")) continue; // drop analytics, recaptcha, stats
    scripts.push(src ? { src: rewrite(src) } : { code: rewrite(code) });
  }
  body = body.replace(/<script\b(?![^>]*type=["']text\/(template|html))[^>]*>[\s\S]*?<\/script>/g, "");
  body = body.replace(/<\/footer>(?![\s\S]*<\/footer>)/, `${CREDIT}</footer>`);
  const styles = [...head.matchAll(/<link[^>]+rel=["']?stylesheet[^>]*>/g)]
    .map(([t]) => t.match(/href=["']([^"']+)/)?.[1])
    .concat([...body.matchAll(/<link[^>]+rel=["']?stylesheet[^>]*>/g)].map(([t]) => t.match(/href=["']([^"']+)/)?.[1]))
    .filter(Boolean);
  const inlineCss = [...head.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
  const title = head.match(/<title>([\s\S]*?)<\/title>/)?.[1].trim() ?? "";
  const description = head.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  const slug = f === "index.html" ? [] : f.replace(/\.html$/, "").split("__");
  const data = {
    slug, type, title: rewrite(title), description: rewrite(description),
    bodyClass: `ega-theme ${type}`.trim(),
    styles: [...new Set(styles.map(rewrite))], inlineCss: rewrite(inlineCss),
    scripts, body: rewrite(body),
  };
  await writeFile(`src/data/pages/${slug.join("__") || "index"}.json`, JSON.stringify(data));
}

// Download assets; CSS gets its own url() refs resolved and localized too.
const done = new Set();
async function fetchAsset(u) {
  if (done.has(u)) return;
  done.add(u);
  const dest = path.join("public", localPath(u));
  const res = await fetch(ORIGIN + u, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) return console.warn("skip", res.status, u);
  await mkdir(path.dirname(dest), { recursive: true });
  const buf = Buffer.from(await res.arrayBuffer());
  if (IMG_EXT.test(u)) {
    await sharp(buf, { animated: true }).webp({ quality: 80 }).toFile(dest).catch((e) => console.warn("img", u, e.message));
  } else if (u.endsWith(".css")) {
    const css = buf.toString("utf8").replace(/url\(\s*["']?([^"')]+)["']?\s*\)/g, (m, ref) => {
      if (/^(data:|https?:|#)/.test(ref)) return m;
      const abs = new URL(ref, ORIGIN + u).pathname;
      if (!abs.startsWith("/assets/")) return m;
      queue.push(abs);
      return `url("${localPath(abs)}")`;
    });
    await writeFile(dest, CONTACT.reduce((s, [re, to]) => s.replace(re, to), css)); // url()s already localized
  } else await writeFile(dest, u.endsWith(".js") ? rewrite(buf.toString("utf8")) : buf);
}
const queue = [...assets];
while (queue.length) await Promise.all(queue.splice(0, 16).map((u) => fetchAsset(u).catch((e) => console.warn("err", u, e.message))));
console.log(`${pages.length} pages, ${done.size} assets`);

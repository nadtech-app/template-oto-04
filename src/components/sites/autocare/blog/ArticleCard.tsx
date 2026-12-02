import type { CSSProperties } from "react";
import { thumb, type Article } from "@/lib/articles";

export function ArticleCard({ a }: { a: Article }) {
  const href = `/${a.slug}`;
  return (
    <div className="card-article grid grid-rows-[auto_1fr] rounded-sm overflow-hidden group" style={{ "--aspect-ratio": "custom" } as CSSProperties}>
      <div className="card-article__image aspect-custom flex items-center justify-center overflow-hidden rounded-md">
        <a href={href} title={a.title} data-prefetch={href}>
          <img loading="lazy" className=" aspect-custom object-contain group-hover:scale-105 transition-transform duration-300 rounded-md " src={thumb(a.image)} alt={a.title} width={491} height={294} />
        </a>
      </div>
      <div className="card-article__body h-full py-3 lg:py-4 flex flex-col gap-2-5">
        <div>
          <div className="cart-article__date text-xs text-neutral-200 mb-2">{a.date}</div>
          <p className="card-article__title font-semibold">
            <a href={href} title={a.title} className="link line-clamp-2 break-word">{a.title}</a>
          </p>
        </div>
        <div className="card-article__desc break-word line-clamp-3 text-neutral-200">{a.summary}</div>
      </div>
    </div>
  );
}

import { thumb, type Article } from "@/lib/articles";

export function ArticleMediaCard({ a }: { a: Article }) {
  const href = `/${a.slug}`;
  return (
    <div className="card-article-media flex gap-2">
      <div className="card-article__image w-[88px] flex-shrink-0 flex-grow-0 ">
        <a className="link line-clamp-2 break-words" href={href} title={a.title} data-prefetch={href}>
          <img loading="lazy" className="aspect-custom object-contain group-hover:scale-105 transition-transform duration-300 rounded-md" src={thumb(a.image)} alt={a.title} width={107} height={80} />
        </a>
      </div>
      <div className="card-article__body">
        <p className="card-article__title font-semibold text-sm">
          <a className="link line-clamp-3 break-word" href={href} title={a.title}>{a.title}</a>
        </p>
      </div>
    </div>
  );
}

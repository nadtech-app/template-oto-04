export type Crumb = { label: string; href?: string; changeUrl?: boolean };

const Sep = () => <span className="mx-1 md:mx-2 inline-block"> / </span>;

// The last crumb is the current page and has no link.
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const current = items.at(-1);
  return (
    <div className="breadcrumbs">
      <div className="container">
        <ul className=" breadcrumb py-3 flex flex-wrap items-center text-xs md:text-sm">
          <li className="home">
            <a className="link" href="/" title="Trang chủ"><span>Trang chủ</span></a> <Sep />
          </li>
          {items.slice(0, -1).map((c) => (
            <li key={c.href}>
              <a className={c.changeUrl ? "changeurl link" : "link"} href={c.href}><span>{c.label}</span></a> <Sep />
            </li>
          ))}
          {current && <li><span className="text-neutral-300">{current.label}</span></li>}
        </ul>
      </div>
    </div>
  );
}

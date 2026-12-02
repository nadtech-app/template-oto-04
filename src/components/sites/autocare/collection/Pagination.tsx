const LINK = "w-[3.6rem] h-[3.6rem] flex items-center justify-center rounded bg-background hover:bg-neutral-50 active:scale-95 transition-transform";

// Static first page of a paginated list, as the source renders it.
export function Pagination({ pages, base = "", navClass = "mt-6 mb-6 " }: { pages: number; base?: string; navClass?: string }) {
  return (
    <nav className={`pages w-full ${navClass}text-center`}>
      <ul className="pagination inline-flex mx-auto items-center gap-2 md:gap-4">
        <li className="active page-item disabled">
          <a className={`page-link text-secondary border border-secondary ${LINK}`} href="javascript:;">1</a>
        </li>
        {Array.from({ length: pages - 1 }, (_, i) => i + 2).map((n) => (
          <li key={n} className="page-item">
            <a className={`page-link ${LINK.replace("flex", "border-transparent border flex")}`} data-page={n} href={`${base}?page=${n}`}>{n}</a>
          </li>
        ))}
        <li className="page-item">
          <a className={`page-link ${LINK}`} data-page="2" href={`${base}?page=2`}>
            <i className="icon fa-solid fa-chevron-right" aria-hidden="true"></i>
          </a>
        </li>
      </ul>
    </nav>
  );
}

import Link from "next/link";
import { Suspense } from "react";
import { CalendarDays, ChevronDown, MapPin, Phone, Search, ShoppingBag, X } from "lucide-react";
import { AddToCart, CartLink, CartPage, Carousel, Comparison, ContactForm, CouponCopy, Gallery, MobileNav } from "./client";
import { bookingLink, itemAt, pages, site, type Item, type Route, type Step, type Video } from "./data";
import { Picture } from "./picture";

const mainNav = [
  { path: "/", title: "Trang chủ" },
  { path: "/dich-vu", title: "Dịch vụ chăm xe", group: true },
  { path: "/collections/all", title: "Sản phẩm", group: false },
  { path: "/tin-tuc", title: "Tin tức" },
  { path: "/bang-gia", title: "Bảng giá" },
];

export function Header() {
  return <header className="site-header">
    <div className="container-wide header-row">
      <MobileNav links={[...mainNav, { path: "/gioi-thieu", title: "Giới thiệu" }, { path: "/lien-he", title: "Liên hệ" }]} />
      <Link href="/" className="logo" aria-label="EGA AutoCare · Trang chủ"><Picture src={site.logo} sizes="145px" eager /></Link>
      <nav className="main-nav" aria-label="Menu chính">
        {mainNav.map(({ path, title, group }) => group === undefined ? <Link key={path} href={path}>{title}</Link> :
          <div className="nav-group" key={path}>
            <Link href={path}>{title} <ChevronDown size={13} /></Link>
            <div className="nav-dropdown">
              {site.groups.filter((item) => item.service === group && item.path !== path).map((item) => <Link key={item.path} href={item.path}>{item.title}</Link>)}
              <Link href={path}>Xem tất cả {group ? "dịch vụ" : "sản phẩm"}</Link>
            </div>
          </div>)}
      </nav>
      <div className="header-actions">
        <Link className="button booking-button" href={bookingLink()}><CalendarDays size={17} /> Đặt lịch</Link>
        <Link className="icon-action" href="/search" aria-label="Tìm kiếm"><Search size={21} /></Link>
        <CartLink />
      </div>
    </div>
  </header>;
}

export function Footer() {
  const { email, phone, facebook, map, zalo, site: nadSite } = site.contact;
  return <footer className="site-footer">
    <div className="container-wide footer-grid">
      <div><Link href="/" className="logo" aria-label="EGA AutoCare"><Picture src={site.footerLogo || site.logo} sizes="145px" /></Link><p>{site.footerText}</p></div>
      <div><h2>Khám phá</h2><Link href="/dich-vu">Dịch vụ chăm xe</Link><Link href="/collections/all">Sản phẩm</Link><Link href="/bang-gia">Bảng giá</Link><Link href="/tin-tuc">Tin tức</Link><Link href="/gioi-thieu">Giới thiệu</Link></div>
      <div><h2>Hỗ trợ khách hàng</h2><Link href="/lien-he">Liên hệ</Link><Link href="/cart">Giỏ hàng</Link><Link href={bookingLink()}>Đặt lịch dịch vụ</Link><Link href={map}>Tìm NAD trên bản đồ</Link></div>
      <div><h2>Liên hệ NAD</h2><Link href={`tel:${phone}`}>{phone}</Link><Link href={`mailto:${email}`}>{email}</Link><div className="social-links"><Link href={zalo}>Zalo</Link><Link href={facebook}>Facebook</Link></div></div>
    </div>
    <div className="container-wide credit"><Link href={nadSite}>Design &amp; development by NAD</Link> {" · "}<a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a></div>
  </footer>;
}

function SectionTitle({ title, subtitle, href }: { title: string; subtitle?: string; href?: string }) {
  return <div className="section-title">
    <div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
    {href && <Link className="text-link" href={href}>Xem tất cả</Link>}
  </div>;
}

function RichText({ html }: { html: string }) {
  // The local import contains HTML limited to article and table markup.
  return html ? <div className="rich-text" dangerouslySetInnerHTML={{ __html: html }} /> : null;
}

function Card({ path }: { path: string }) {
  const item = itemAt(path);
  if (!item) return null;
  const service = item.kind === "service";
  return <article className="item-card">
    <Link className="item-image" href={path}>
      <Picture src={item.gallery[0]} alt={item.title} sizes="(max-width: 640px) 48vw, (max-width: 1000px) 30vw, 250px" />
      {item.gallery[1] && <Picture src={item.gallery[1]} className="second-image" sizes="250px" />}
      {item.oldPrice && <span className="sale-mark">Ưu đãi</span>}
    </Link>
    <div className="item-info">
      {item.brand && <p className="item-brand">{item.brand}</p>}
      <h3><Link href={path}>{item.title}</Link></h3>
      <div className="item-bottom">
        <div><strong>{item.price || "Liên hệ"}</strong>{item.oldPrice && <del>{item.oldPrice}</del>}</div>
        {service ? <Link className="card-action" href={bookingLink(item.title)} aria-label={`Đặt lịch: ${item.title}`}><CalendarDays size={18} /></Link> : <AddToCart path={path} compact />}
      </div>
    </div>
  </article>;
}

export function ItemGrid({ paths, rail = false }: { paths: string[]; rail?: boolean }) {
  return paths.length ? <div className={rail ? "item-rail" : "item-grid"}>{paths.map((path) => <Card key={path} path={path} />)}</div> : (
    <div className="empty-panel"><ShoppingBag size={28} /><p>Chưa có sản phẩm trong danh mục này.</p><Link href="/collections/all" className="text-link">Xem tất cả sản phẩm</Link></div>
  );
}

function PostGrid({ paths }: { paths: string[] }) {
  return <div className="post-grid">
    {paths.map((path) => {
      const post = pages[path];
      if (post?.kind !== "post") return null;
      return <article className="post-card" key={path}>
        <Link className="post-image" href={path}><Picture src={post.image} alt={post.title} sizes="(max-width: 760px) 100vw, 400px" /></Link>
        <div>{post.date && <p className="item-brand">{post.date}</p>}<h3><Link href={path}>{post.title}</Link></h3><p>{post.description}</p></div>
      </article>;
    })}
  </div>;
}

function Steps({ items }: { items: Step[] }) {
  return <ol className="steps-grid">{items.map((item, index) => <li key={item.title}>
    {item.image && <div className="step-icon"><Picture src={item.image} sizes="50px" /></div>}
    <div><span className="step-number">Bước {index + 1}</span><h3>{item.title}</h3>{item.text && <p>{item.text}</p>}</div>
  </li>)}</ol>;
}

function Videos({ items }: { items: Video[] }) {
  return <div className="video-grid">{items.map(({ title, image, url }) => (
    <Link href={url} target="_blank" rel="noreferrer" key={url} className="video-card">
      <div className="video-image"><Picture src={image} sizes="(max-width: 640px) 50vw, 250px" /><span aria-hidden="true">▶</span></div>
      <strong>{title}</strong>
    </Link>
  ))}</div>;
}

export function Home() {
  const { sections, promo, groups, compare, pricing, process, benefits, feature, videos, products, services, posts } = site;
  return <main>
    <h1 className="sr-only">EGA AutoCare</h1>
    <div className="container-wide hero-wrap"><Carousel /></div>
    <section className="container-wide section-space" id="uu-dai">
      <SectionTitle title={promo.title} subtitle={promo.gift} href="/collections/all" />
      <ItemGrid paths={products} rail />
    </section>
    <section className="section-space tinted"><div className="container-wide">
      <SectionTitle {...sections.coupons} />
      <div className="coupon-grid">{site.coupons.map(({ title, text, expires, code, rules }) => <article className="coupon" key={code}>
        <h3>{title}</h3><p>{text}</p><p className="muted">{expires}</p>
        <div className="coupon-code"><strong>{code}</strong><CouponCopy code={code} /></div>
        {rules && <details><summary>Điều kiện áp dụng</summary><p>{rules}</p></details>}
      </article>)}</div>
    </div></section>
    <section className="container-wide section-space"><SectionTitle {...sections.product_slider_2} href="/dich-vu" /><ItemGrid paths={services} rail /></section>
    <section className="section-space process-section"><div className="container-wide">
      <SectionTitle {...sections["process-steps"]} />
      <div className="process-hero"><Picture src={site.processHero} sizes="(max-width: 760px) 100vw, 960px" /></div>
      <Steps items={process} />
    </div></section>
    <section className="container-wide section-space">
      <SectionTitle {...sections["before-after"]} />
      <div className="comparison-grid">{compare.map((pair) => <Comparison key={pair.before} {...pair} />)}</div>
    </section>
    <section className="section-space tinted"><div className="container-wide">
      <SectionTitle {...sections["service-pricing"]} href="/bang-gia" />
      <div className="pricing-grid">{pricing.map(({ title, price, features, badge }) => <article className="surface price-card" key={title}>
        {badge && <p className="price-badge">{badge}</p>}<h3>{title}</h3><strong>{price}</strong>
        <ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        <Link href={bookingLink(title)} className="button">Đặt lịch gói này</Link>
      </article>)}</div>
    </div></section>
    <section className="container-wide section-space">
      <SectionTitle {...sections["product-tabs"]} />
      <div className="category-links">{groups.filter((g) => !g.service && g.path !== "/collections/all").map(({ path, title }) => <Link href={path} key={path}>{title}</Link>)}</div>
    </section>
    <section className="container-wide section-space pt-0"><SectionTitle {...sections.product_slider_1} href="/san-pham-noi-bat" /><ItemGrid paths={products.slice(0, 5)} /></section>
    {site.wideBanner && <div className="container-wide"><Link className="wide-banner" href="/dich-vu" aria-label="Xem dịch vụ"><Picture src={site.wideBanner} alt="Dịch vụ chăm sóc xe EGA AutoCare" /></Link></div>}
    <section className="container-wide section-space"><SectionTitle {...sections["video-review"]} /><Videos items={videos} /></section>
    <section className="section-space tinted"><div className="container-wide feature-grid">
      <div className="feature-photo"><Picture src={feature.image} sizes="(max-width: 760px) 100vw, 50vw" /></div>
      <div><SectionTitle {...sections["hot-spots"]} /><p>{feature.text}</p>{feature.notes.length > 0 && <ul>{feature.notes.map((note) => <li key={note}>{note}</li>)}</ul>}<Link className="button mt-5" href="/dich-vu">Xem dịch vụ</Link></div>
    </div></section>
    <section className="container-wide section-space"><SectionTitle {...sections.blogs} href="/tin-tuc" /><PostGrid paths={posts.slice(0, 6)} /></section>
    <section className="container-wide benefits-grid" aria-label="Quyền lợi khách hàng">
      {benefits.map(({ title, text, image }) => <div key={title}>
        <div className="step-icon"><Picture src={image} sizes="46px" /></div><div><h3>{title}</h3><p>{text}</p></div>
      </div>)}
    </section>
  </main>;
}

export function PageFrame({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return <main className="container-wide interior">
    <nav className="breadcrumbs" aria-label="Đường dẫn"><Link href="/">Trang chủ</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span></nav>
    <div className="page-heading"><h1>{title}</h1>{description && <p>{description}</p>}</div>
    {children}
  </main>;
}

function ItemPage({ page, path }: { page: Item; path: string }) {
  const service = page.kind === "service";
  const related = page.related.length ? page.related : (service ? site.services : site.products).filter((p) => p !== path).slice(0, 5);
  return <PageFrame title={page.title}>
    <div className="product-layout">
      <Gallery images={page.gallery.filter(Boolean)} title={page.title} />
      <div className="product-description">
        {page.brand && <p className="item-brand">{page.brand}</p>}<p>{page.short || page.description}</p>
        <div className="detail-price"><strong>{page.price || "Liên hệ"}</strong>{page.oldPrice && <del>{page.oldPrice}</del>}</div>
        {service ? <Link className="button" href={bookingLink(page.title)}><CalendarDays size={18} /> Đặt lịch dịch vụ</Link> : <AddToCart path={path} />}
        <Link className="contact-line" href={`tel:${site.contact.phone}`}><Phone size={17} /> Tư vấn qua số {site.contact.phone}</Link>
        {page.body && <><h2 className="mt-7 mb-3">{service ? "Thông tin dịch vụ" : "Mô tả sản phẩm"}</h2><RichText html={page.body} /></>}
        {page.tabs.filter((tab) => tab.body).map((tab, i) => <details className="detail-tab" key={i}><summary>{tab.title}</summary><RichText html={tab.body} /></details>)}
      </div>
    </div>
    {page.process?.length ? <section className="section-space"><SectionTitle title="Quy trình thực hiện" /><Steps items={page.process} /></section> : null}
    {page.compare.length > 0 && <section className="section-space"><SectionTitle title="Trước & sau" /><div className="comparison-grid">{page.compare.map((pair) => <Comparison key={pair.before} {...pair} />)}</div></section>}
    {page.videos.length > 0 && <section className="section-space"><SectionTitle title={service ? "Xem dịch vụ thực tế" : "Xem sản phẩm thực tế"} /><Videos items={page.videos} /></section>}
    <section className="section-space"><SectionTitle title={service ? "Dịch vụ liên quan" : "Sản phẩm liên quan"} /><ItemGrid paths={related} rail /></section>
  </PageFrame>;
}

export function SearchForm({ query = "" }: { query?: string }) {
  return <form action="/search" className="search-form">
    <label className="sr-only" htmlFor="q">Từ khóa</label>
    <input id="q" type="search" name="q" defaultValue={query} placeholder="Nhập từ khóa để tìm kiếm" required />
    <button className="button" type="submit"><Search size={18} /> Tìm kiếm</button>
  </form>;
}

function ContactPage() {
  const { name, email, phone, zalo, facebook, map } = site.contact;
  return <PageFrame title="Liên hệ">
    <div className="contact-grid">
      <aside className="surface p-6"><h2>{name}</h2><div className="contact-links">
        <Link href={`tel:${phone}`}><Phone size={18} />{phone}</Link><Link href={`mailto:${email}`}>{email}</Link><Link href={map}><MapPin size={18} />Tìm NAD trên Google Maps</Link>
        <Link href={zalo}>Nhắn tin qua Zalo</Link><Link href={facebook}>Facebook</Link>
      </div></aside>
      <Suspense fallback={<p>Đang tải biểu mẫu…</p>}><ContactForm /></Suspense>
    </div>
  </PageFrame>;
}

export function ContentPage({ page, path }: { page: Route; path: string }) {
  switch (page.kind) {
    case "service":
    case "product":
      return <ItemPage page={page} path={path} />;
    case "catalog": {
      const groups = site.groups.filter((group) => group.path !== path && group.service === page.serviceCatalog);
      return <PageFrame title={page.title} description={page.description}>
        {page.image && <div className="wide-banner mb-6"><Picture src={page.image} alt={page.title} /></div>}
        <div className="catalog-layout"><aside className="catalog-nav">
          <h2>{page.serviceCatalog ? "Nhóm dịch vụ" : "Danh mục sản phẩm"}</h2>
          {groups.map((group) => <Link key={group.path} href={group.path}>{group.title}</Link>)}
        </aside><ItemGrid paths={page.items} /></div>
      </PageFrame>;
    }
    case "blog":
      return <PageFrame title={page.title} description={page.description}>
        <nav className="category-links mb-7" aria-label="Chủ đề bài viết">
          <Link href="/tin-tuc">Tất cả</Link>{site.blogTags.map(({ title, path: tag }) => <Link href={tag} aria-current={tag === path || undefined} key={tag}>{title}</Link>)}
        </nav>
        <PostGrid paths={page.items} />
      </PageFrame>;
    case "post":
      return <PageFrame title={page.title}>
        <article className="article-body">
          {page.date && <p className="item-brand mb-4">{page.date}</p>}
          {page.image && <div className="article-image"><Picture src={page.image} alt={page.title} eager sizes="(max-width: 850px) 100vw, 850px" /></div>}
          <RichText html={page.body} />
        </article>
        <section className="section-space"><SectionTitle title="Cẩm nang chăm sóc xe" href="/tin-tuc" /><PostGrid paths={site.posts.filter((post) => post !== path).slice(0, 3)} /></section>
      </PageFrame>;
    case "pricing":
      return <PageFrame title={page.title} description={page.description}>
        {page.tables.map(({ title, body }, i) => <section key={i} className="pricing-table">
          <h2>{title}</h2><RichText html={body} />
        </section>)}
        <Link className="button" href={bookingLink()}><CalendarDays size={18} /> Đặt lịch dịch vụ</Link>
      </PageFrame>;
    case "contact":
      return <ContactPage />;
    case "cart":
      return <PageFrame title="Giỏ hàng"><CartPage /></PageFrame>;
    case "info":
      return <PageFrame title={page.title}><div className="article-body"><RichText html={page.body} /></div></PageFrame>;
    default:
      return <PageFrame title="Tìm kiếm"><SearchForm /></PageFrame>;
  }
}

export function MissingPage() {
  return <PageFrame title="Không tìm thấy trang">
    <div className="empty-panel"><X size={30} /><p>Trang bạn yêu cầu hiện không khả dụng.</p><Link className="button mt-3" href="/">Về trang chủ</Link></div>
  </PageFrame>;
}

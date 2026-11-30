"use client";

import Link from "next/link";
import { useState, useSyncExternalStore, type FormEvent } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Copy, Mail, Menu, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Picture } from "./picture";
import { itemAt, priceValue, site, type PhotoPair } from "./data";

const cartKey = "autocare-cart";
const cartEvent = "autocare-cart-change";
type Cart = Record<string, number>;

function subscribe(listener: () => void) {
  window.addEventListener(cartEvent, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(cartEvent, listener);
    window.removeEventListener("storage", listener);
  };
}

function cartSnapshot() {
  try { return localStorage.getItem(cartKey) || "{}"; }
  catch { return "{}"; }
}

function readCart(snapshot: string): Cart {
  try {
    const data: unknown = JSON.parse(snapshot);
    if (data && typeof data === "object") {
      return Object.fromEntries(Object.entries(data).filter(([path, count]) =>
        site.products.includes(path) && typeof count === "number" && Number.isInteger(count) && count > 0));
    }
  } catch {}
  return {};
}

function useCart() {
  return readCart(useSyncExternalStore(subscribe, cartSnapshot, () => "{}"));
}

function updateCart(path: string, count: number) {
  const cart = readCart(cartSnapshot());
  const next = Math.min(99, (cart[path] ?? 0) + count);
  if (next > 0) cart[path] = next;
  else delete cart[path];
  localStorage.setItem(cartKey, JSON.stringify(cart));
  window.dispatchEvent(new Event(cartEvent));
}

export function MobileNav({ links }: { links: { path: string; title: string }[] }) {
  const pathname = usePathname();
  return <details className="mobile-nav" key={pathname}>
    <summary aria-label="Menu"><Menu size={23} /></summary>
    <nav aria-label="Menu di động">
      {links.map(({ path, title }) => <Link prefetch={false} key={path} href={path} onClick={(event) => {
        event.currentTarget.closest("details")?.removeAttribute("open");
      }}>{title}</Link>)}
    </nav>
  </details>;
}

export function CartLink() {
  const cart = useCart();
  const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  return <Link className="icon-action cart-icon" href="/cart" aria-label={`Giỏ hàng, ${count} sản phẩm`}><ShoppingBag size={21} />{count > 0 && <span>{count}</span>}</Link>;
}

export function AddToCart({ path, compact = false }: { path: string; compact?: boolean }) {
  const [status, setStatus] = useState("");
  return <button type="button" className={compact ? "card-action" : "button"} aria-label={status || (compact ? "Thêm vào giỏ" : undefined)} onClick={() => {
    try {
      updateCart(path, 1);
      setStatus("Đã thêm vào giỏ");
    } catch { setStatus("Không thể lưu giỏ hàng"); }
  }}>
    {status === "Đã thêm vào giỏ" ? <Check size={18} /> : <ShoppingBag size={18} />}
    {!compact && <span aria-live="polite">{status || "Thêm vào giỏ hàng"}</span>}
  </button>;
}

export function CartPage() {
  const cart = useCart();
  const lines = Object.entries(cart).flatMap(([path, count]) => {
    const item = itemAt(path);
    return item ? [{ path, count, item }] : [];
  });
  const total = lines.reduce((sum, { item, count }) => sum + count * priceValue(item.price), 0);
  const currency = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });
  const mail = new URLSearchParams({
    subject: "Yêu cầu tư vấn đơn hàng EGA AutoCare",
    body: lines.map(({ item, count }) => `${count} × ${item.title} · ${item.price}`).join("\n"),
  });
  if (!lines.length) return <div className="empty-panel"><ShoppingBag size={33} /><h2>Giỏ hàng của bạn đang trống</h2><Link className="button mt-4" href="/collections/all">Tiếp tục mua sắm</Link></div>;
  return <div className="cart-grid">
    <div className="grid gap-3">
      {lines.map(({ path, count, item }) => <article className="cart-row" key={path}>
        <Link className="cart-photo" href={path}><Picture src={item.gallery[0]} alt={item.title} sizes="96px" /></Link>
        <div><Link href={path}><strong>{item.title}</strong></Link><p>{item.price}</p>
          <div className="quantity">
            <button type="button" aria-label={`Giảm số lượng ${item.title}`} onClick={() => updateCart(path, -1)}><Minus size={15} /></button>
            <span>{count}</span>
            <button type="button" aria-label={`Tăng số lượng ${item.title}`} onClick={() => updateCart(path, 1)}><Plus size={15} /></button>
            <button className="remove" type="button" aria-label={`Xóa ${item.title}`} onClick={() => updateCart(path, -count)}><Trash2 size={16} /></button>
          </div>
        </div>
      </article>)}
    </div>
    <aside className="surface p-6"><h2>Tóm tắt đơn hàng</h2><p className="my-4 flex justify-between gap-3">Tạm tính <strong>{currency.format(total)}</strong></p><Link className="button w-full" href={`mailto:${site.contact.email}?${mail.toString().replaceAll("+", "%20")}`}>Liên hệ đặt hàng</Link></aside>
  </div>;
}

export function Carousel() {
  const [index, setIndex] = useState(0);
  const slides = site.carousel;
  const slide = slides[index];
  const move = (step: number) => setIndex((current) => (current + step + slides.length) % slides.length);
  return <section className="hero" aria-label="Chương trình nổi bật">
    <Link href={index ? "/collections/all" : "/bang-gia"} className="hero-slide">
      <Picture src={slide.image} alt={index ? "Ưu đãi sản phẩm chăm sóc ô tô" : "Chăm sóc xe chuyên nghiệp, đánh thức vẻ đẹp và bảo vệ toàn diện"} eager />
    </Link>
    <div className="hero-controls">
      <button type="button" aria-label="Banner trước" onClick={() => move(-1)}><ArrowLeft size={17} /></button>
      {slides.map(({ alt }, i) => <button type="button" className="slide-dot" aria-label={`Banner ${i + 1}`} aria-current={i === index} key={alt} onClick={() => setIndex(i)} />)}
      <button type="button" aria-label="Banner tiếp theo" onClick={() => move(1)}><ArrowRight size={17} /></button>
    </div>
  </section>;
}

export function Gallery({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState(0);
  return <div>
    <div className="gallery-image"><Picture src={images[index]} alt={title} sizes="(max-width: 760px) 100vw, 50vw" eager /></div>
    {images.length > 1 && <div className="gallery-thumbs mt-3">
      {images.map((image, i) => <button className="thumb" key={image} type="button" aria-label={`Ảnh ${i + 1}`} aria-pressed={index === i} onClick={() => setIndex(i)}>
        <Picture src={image} sizes="76px" />
      </button>)}
    </div>}
  </div>;
}

export function Comparison({ title, before, after }: PhotoPair) {
  const [position, setPosition] = useState(50);
  return <figure>
    <div className="comparison-photos">
      <Picture src={before} alt={`Trước khi chăm sóc: ${title}`} sizes="(max-width: 760px) 100vw, 50vw" />
      <div className="comparison-layer" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
        <Picture src={after} alt={`Sau khi chăm sóc: ${title}`} sizes="(max-width: 760px) 100vw, 50vw" />
      </div>
      <span className="comparison-label left-3">Trước</span><span className="comparison-label right-3">Sau</span>
      <span className="comparison-line" style={{ left: `${position}%` }} aria-hidden="true">↔</span>
      <input aria-label={`So sánh trước và sau: ${title}`} type="range" min="0" max="100" value={position} onChange={(event) => setPosition(Number(event.target.value))} />
    </div>
    {title && <figcaption className="mt-2 font-semibold">{title}</figcaption>}
  </figure>;
}

export function CouponCopy({ code }: { code: string }) {
  const [message, setMessage] = useState("Sao chép");
  return <button type="button" className="copy" onClick={async () => {
    try { await navigator.clipboard.writeText(code); setMessage("Đã sao chép"); }
    catch { setMessage("Chọn mã để sao chép"); }
  }}><Copy size={15} /><span aria-live="polite">{message}</span></button>;
}

export function ContactForm() {
  const params = useSearchParams();
  const service = params.get("dichVu") ?? "";
  const booking = Boolean(service) || params.has("datLich");
  const [draft, setDraft] = useState("");
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const selected = service || data.get("Dịch vụ");
    const query = new URLSearchParams({
      subject: selected ? "Đặt lịch: " + selected : "Liên hệ EGA AutoCare",
      body: Array.from(data.entries()).map(([label, value]) => label + ": " + value).join("\n"),
    });
    setDraft(`mailto:${site.contact.email}?${query.toString().replaceAll("+", "%20")}`);
  }
  return <form className="surface contact-form" onSubmit={prepare} onChange={() => setDraft("")}>
    <h2 id="dat-lich">{booking ? "Đặt lịch dịch vụ" : "Gửi liên hệ"}</h2>
    {service && <p className="muted">{service}</p>}
    {booking && !service && <label>Dịch vụ
      <select name="Dịch vụ" defaultValue="" required>
        <option value="" disabled>Chọn dịch vụ</option>
        {site.services.map((path) => <option key={path}>{itemAt(path)?.title}</option>)}
      </select>
    </label>}
    <label>Họ và tên<input name="Họ và tên" autoComplete="name" required /></label>
    <label>Email<input type="email" name="Email" autoComplete="email" required /></label>
    <label>Số điện thoại<input type="tel" name="Số điện thoại" autoComplete="tel" required={booking} /></label>
    {booking && <label>Ngày dự kiến<input type="date" name="Ngày dự kiến" /></label>}
    <label>Nội dung<textarea name="Nội dung" rows={4} required /></label>
    <button className="button" type="submit"><Mail size={17} /> Soạn email</button>
    {draft && <p role="status"><Link className="text-link" href={draft}>Mở bản nháp trong ứng dụng email</Link></p>}
  </form>;
}

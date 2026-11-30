export default function NotFound() {
  return (
    <main style={{ padding: "80px 16px", textAlign: "center", fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700 }}>404 – Không tìm thấy trang</h1>
      <p style={{ margin: "12px 0 24px" }}>Trang bạn tìm không tồn tại.</p>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full reload so theme JS re-inits */}
      <a href="/" style={{ color: "#e30019", fontWeight: 600 }}>Về trang chủ</a>
      <p style={{ marginTop: 48, fontSize: 13, opacity: 0.7 }}>Design &amp; development by NAD</p>
    </main>
  );
}

import "./globals.css";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="ega-theme" suppressHydrationWarning>{children}</body>
    </html>
  );
}

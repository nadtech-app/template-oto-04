import type { Metadata } from "next";
import { Header, Footer } from "@/components/sites/autocare/storefront";
import { site } from "@/components/sites/autocare/data";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: site.name, template: "%s | EGA AutoCare" },
  description: site.footerText,
  icons: { icon: { url: site.logo, type: "image/webp" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700&display=swap" /></head><body className="antialiased" suppressHydrationWarning>
        <script src="/demo-form.js" async />
    <Header />
    {children}
    <Footer />
  </body></html>;
}

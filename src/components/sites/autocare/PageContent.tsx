import type { Page } from "@/lib/pages";
import { CollectionPage } from "@/components/sites/autocare/collection/CollectionPage";
import { ProductPage } from "@/components/sites/autocare/product/ProductPage";
import { ArticlePage } from "@/components/sites/autocare/blog/ArticlePage";
import { HomePage } from "@/components/sites/autocare/pages/HomePage";
import { AboutPage } from "@/components/sites/autocare/pages/AboutPage";
import { ContactPage } from "@/components/sites/autocare/pages/ContactPage";
import { PricingPage } from "@/components/sites/autocare/pages/PricingPage";
import { SearchPage } from "@/components/sites/autocare/pages/SearchPage";
import { BlogPage } from "@/components/sites/autocare/blog/BlogPage";

// Picks the template for a page; each template reads its records from src/data.
export function PageContent({ page }: { page: Page }) {
  const handle = page.slug.at(-1) ?? "";
  switch (page.type) {
    case "collection":
      return <CollectionPage handle={handle} />;
    case "product":
      return <ProductPage slug={handle} />;
    case "product.service":
      return <ProductPage slug={handle} service />;
    case "article":
      return <ArticlePage slug={handle} />;
    case "blog":
      return <BlogPage path={page.slug.join("/")} />;
    case "index":
      return <HomePage />;
    case "page":
      return <AboutPage />;
    case "page.contact":
      return <ContactPage />;
    case "page.pricing":
      return <PricingPage />;
    case "search":
      return <SearchPage />;
    default:
      throw new Error(`no template for ${page.type}`);
  }
}

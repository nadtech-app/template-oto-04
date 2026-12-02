import type { Page } from "@/lib/pages";
import { product } from "@/lib/catalog";
import { ThemeScripts } from "./ThemeScripts";
import { PageContent } from "./PageContent";
import { Header } from "./shell/Header";
import { Footer } from "./shell/Footer";
import { MenuDrawer } from "./shell/MenuDrawer";
import { ShareList } from "./shell/ShareList";
import { CroButtons } from "./shell/CroButtons";
import { Drawers } from "./shell/Drawers";
import { AddToCartPopup } from "./shell/AddToCartPopup";
import { Popups } from "./shell/Popups";
import { BookingPortal } from "./shell/BookingPortal";
import { Modals } from "./shell/Modals";

// The booking form's reCAPTCHA script fills this hidden input by id.
const tokenOf = (page: Page) => page.scripts.map((s) => s.code?.match(/Token-([0-9a-f]+)/)?.[1]).find(Boolean) ?? "";

export function ThemePage({ page }: { page: Page }) {
  const home = page.type === "index";
  return (
    <>
      {page.styles.map((href) => <link key={href} rel="stylesheet" href={href} precedence="theme" />)}
      <div id="__nuxt" suppressHydrationWarning>
        <div className="trevi-page" suppressHydrationWarning>
          <Header transparent={home} />
          <main>
            <PageContent page={page} />
          </main>
          <Footer home={home} />{" "}
          <MenuDrawer />{" "}
          <ShareList />{" "}
          <CroButtons template={page.type} product={page.type.startsWith("product") ? product(page.slug.at(-1) ?? "") : undefined} service={page.type === "product.service"} />{" "}
          <Drawers />{" "}
          <AddToCartPopup />{" "}
          <Popups />{" "}
          <BookingPortal token={tokenOf(page)} />{" "}
          <Modals />
        </div>
      </div>
      <div id="teleports"></div>
      <ThemeScripts scripts={page.scripts} bodyClass={page.bodyClass} />
    </>
  );
}

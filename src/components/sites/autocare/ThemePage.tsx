import type { Page } from "@/lib/pages";
import { ThemeScripts } from "./ThemeScripts";

export function ThemePage({ page }: { page: Page }) {
  return (
    <>
      {page.styles.map((href) => <link key={href} rel="stylesheet" href={href} precedence="theme" />)}
      <style href={`inline-${page.type}`} precedence="theme-inline">{page.inlineCss}</style>
      <div className="contents" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: page.body }} />
      <ThemeScripts scripts={page.scripts} bodyClass={page.bodyClass} />
    </>
  );
}

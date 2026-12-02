import type { DetailedHTMLProps, HTMLAttributes } from "react";

// The theme's web components (card-product, portal-opener, …) are defined by its JS at runtime.
declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      [tag: `${string}-${string}`]: DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & { class?: string; [attr: string]: unknown };
    }
  }
}

import type { Locale } from "../../i18n/locales";
import type { Crumb } from "../../lib/jsonld";
import type { ProductPageCopy } from "../../i18n/pages/products/types";

/** Props every custom product hero receives from ProductPage. */
export interface HeroProps {
  locale: Locale;
  copy: ProductPageCopy;
  crumbs: Crumb[];
  crumbsLabel: string;
  cta: { label: string; href: string; analytics?: string; location?: string };
  secondary: { label: string; href: string };
}

// Small builders for schema.org structured data, so every page names URLs the
// same way: absolute, on THIS build's host (dicta.uz or dicta.live), with the
// trailing slash the canonical uses.

import { SITE } from "../../site.config.mjs";
import type { Locale } from "../i18n/locales";
import { localePath } from "../i18n/utils";

/** Absolute, slashed URL of a bare route in a locale. */
export function absoluteUrl(path: string, locale: Locale): string {
  return new URL(localePath(path, locale), SITE.url).toString();
}

export interface Crumb {
  name: string;
  /** Bare route ("/features/ai-chat"); the locale prefix is added here. */
  path: string;
}

/** BreadcrumbList: position 1 first, every `item` an absolute URL. */
export function breadcrumbJsonLd(crumbs: Crumb[], locale: Locale): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path, locale),
    })),
  };
}

/** CollectionPage whose mainEntity is the ordered list of the pages it lists. */
export function collectionPageJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  locale: Locale;
  inLanguage: string;
  /** `url` is an absolute URL. */
  items: { name: string; url: string }[];
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path, opts.locale),
    inLanguage: opts.inLanguage,
    isPartOf: { "@type": "WebSite", name: "Dicta", url: SITE.url },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: opts.items.length,
      itemListElement: opts.items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: it.url,
        name: it.name,
      })),
    },
  };
}

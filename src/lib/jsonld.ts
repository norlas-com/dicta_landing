// Small builders for schema.org structured data, so every page names URLs the
// same way: absolute, on THIS build's host (dicta.uz or dicta.live), with the
// trailing slash the canonical uses.

import { SITE } from "../../site.config.mjs";
import type { Locale } from "../i18n/locales";
import { localePath } from "../i18n/utils";
import { SOCIAL_LINKS } from "../i18n/pages/nav";

/** Absolute, slashed URL of a bare route in a locale. */
export function absoluteUrl(path: string, locale: Locale): string {
  return new URL(localePath(path, locale), SITE.url).toString();
}

export interface Crumb {
  name: string;
  /** Bare route ("/ai/ask"); the locale prefix is added here. */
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

/** One factual sentence per language: what Dicta is, nothing promotional. */
const ORG_DESCRIPTION: Record<Locale, string> = {
  uz: "Dicta onlayn va yuzma-yuz uchrashuvlarni yozib oladi, matnga aylantiradi va AI yordamida xulosa hamda vazifalarni tayyorlaydi.",
  ru: "Dicta записывает онлайн и живые встречи, расшифровывает их и с помощью ИИ готовит итоги и задачи.",
  en: "Dicta records online and in-person meetings, transcribes them and uses AI to write the summary and the action items.",
  ar: "تسجّل Dicta الاجتماعات عبر الإنترنت والحضورية وتفرّغها نصًّا وتستخدم الذكاء الاصطناعي لكتابة الملخص والمهام.",
};

/**
 * The site Organization (emitted on each homepage; other pages reference it by
 * @id). The logo is the 1024x1024 raster mark, not an app icon. `sameAs` lists
 * only real profiles: it is filled from nav.ts SOCIAL_LINKS once any is set.
 */
export function organizationJsonLd(locale: Locale): Record<string, unknown> {
  const sameAs = Object.values(SOCIAL_LINKS).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: "Dicta",
    url: `${SITE.url}/`,
    logo: new URL("/logo-mark.png", SITE.url).toString(),
    description: ORG_DESCRIPTION[locale],
    ...(sameAs.length ? { sameAs } : {}),
  };
}

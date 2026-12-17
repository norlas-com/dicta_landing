// "At a glance" facts: short, checkable statements an answer engine can quote.
// Only facts with a source in this repo: platforms from PRODUCTS[].os, the
// languages Dicta transcribes, plans from the billing catalog (or paidOnly when
// it is unavailable), and the few hard limits the product pages state.
import type { Locale } from "../i18n/locales";
import { FACTS } from "../i18n/pages/facts";
import type { BillingCatalog } from "./catalog";
import { ALL_LOCALES } from "../i18n/locales";
import { PRODUCTS, PRODUCT_SLUGS, type PageKey } from "./products";

export interface Fact {
  label: string;
  value: string;
}

/** Catalog feature key that gates a product (catalog plans[].features). */
const PLAN_FEATURE: Partial<Record<PageKey, string>> = {
  webinars: "webinars",
  "live-translation": "live_translation",
  "ai/ask": "ask_ai",
  integrations: "integrations",
};

/** Services a product connects to, as named on its page. */
const WORKS_WITH: Partial<Record<PageKey, string[]>> = {
  notetaker: ["Zoom", "Google Meet", "Microsoft Teams"],
  integrations: ["Hisobot", "Trello", "Jira", "ClickUp", "Asana", "Telegram"],
  "ai/tasks": ["Hisobot", "Trello", "Jira", "ClickUp", "Asana"],
};

/** Platform names of a products.ts `os` string, with "Web" in the page language. */
export function platformList(os: string, locale: Locale): string[] {
  const c = FACTS[locale];
  return os.split(/,\s*/).map((p) => (p === "Web" ? c.web : p));
}

function planNames(key: PageKey, locale: Locale, catalog: BillingCatalog | null): string {
  const c = FACTS[locale];
  const entry = PRODUCTS.find((p) => p.key === key)!;
  const feature = PLAN_FEATURE[key];
  if (!catalog) return entry.paidOnly ? c.paidPlansNoCatalog : c.allPlansNoCatalog;
  const plans = feature ? catalog.plans.filter((p) => p.features?.includes(feature)) : catalog.plans;
  const names = plans.map((p) => p.name).join(c.sep);
  return feature ? `${names}${c.paidOnly}` : names;
}

export function productFacts(key: PageKey, locale: Locale, catalog: BillingCatalog | null): Fact[] {
  const c = FACTS[locale];
  const entry = PRODUCTS.find((p) => p.key === key);
  if (!entry) throw new Error(`no product entry for ${key}`);
  const facts: Fact[] = [
    { label: c.platforms, value: platformList(entry.os, locale).join(c.sep) },
    { label: c.languages, value: c.languageList },
    { label: c.plans, value: planNames(key, locale, catalog) },
  ];
  const works = WORKS_WITH[key];
  if (works) facts.push({ label: c.worksWith, value: works.join(c.sep) });
  const limit = c.limitText[key];
  if (limit) facts.push({ label: c.limits, value: limit });
  return facts;
}

/** Every platform any product runs on, in first-seen order. */
export function allPlatforms(): string[] {
  return [...new Set(PRODUCTS.flatMap((p) => p.os.split(/,\s*/)))];
}

export interface HomeFact {
  label: string;
  count: number;
  detail: string;
}

/** The home page's numbers: all counted from the registry and the catalog, no usage claims. */
export function homeFacts(locale: Locale, catalog: BillingCatalog | null): HomeFact[] {
  const c = FACTS[locale];
  const platforms = allPlatforms();
  const facts: HomeFact[] = [
    { label: c.home.languages, count: ALL_LOCALES.length, detail: c.languageList },
    { label: c.home.platforms, count: platforms.length, detail: platformList(platforms.join(", "), locale).join(c.sep) },
    { label: c.home.products, count: PRODUCT_SLUGS.length, detail: c.home.productsDetail(PRODUCT_SLUGS.length) },
  ];
  if (catalog) facts.push({ label: c.home.plans, count: catalog.plans.length, detail: catalog.plans.map((p) => p.name).join(c.sep) });
  return facts;
}

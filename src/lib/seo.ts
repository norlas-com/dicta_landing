// Head-level SEO helpers shared by every page: the <title> brand rule and the
// cross-domain hreflang cluster. Dependency-free (site.config.mjs only), so
// node tests can import it.
import { SITES } from "../../site.config.mjs";
import type { Locale } from "../i18n/locales";

export const BRAND = "Dicta";
/** Longest <title> we ship, brand suffix included. */
export const TITLE_MAX = 60;

/** "Dicta" as a word start: "Dicta", "Dicta’s", Uzbek "Dictadan", but not "Dictation". */
const BRAND_RE = /(?<!\p{L})Dicta(?!t)/u;

/**
 * The page <title>: the title as written, plus " | Dicta" unless it already
 * names the brand. A trailing " | Dicta" or " — Dicta" in the input is dropped
 * first, so every page ends up with the same suffix style.
 */
export function titleWithBrand(title: string): string {
  const core = title.replace(/\s*[|–—-]\s*Dicta\s*$/u, "").trim();
  return BRAND_RE.test(core) ? core : `${core} | ${BRAND}`;
}

// ---------------------------------------------------------------------------
// hreflang across dicta.uz and dicta.live
//
// Both hosts publish English and Russian with the same copy. They are regional
// variants of one site, so every page lists one reciprocal cluster over both
// hosts: dicta.uz for Uzbekistan (uz-UZ, ru-UZ, en-UZ), dicta.live for
// everyone else (en, ru, ar), and x-default on the English global page.
// Canonicals stay self-referencing on each host.

export type SiteId = keyof typeof SITES;

export interface ClusterMember {
  site: SiteId;
  locale: Locale;
  hreflang: string;
}

export const HREFLANG_CLUSTER: readonly ClusterMember[] = [
  { site: "uz", locale: "uz", hreflang: "uz-UZ" },
  { site: "uz", locale: "ru", hreflang: "ru-UZ" },
  { site: "uz", locale: "en", hreflang: "en-UZ" },
  { site: "global", locale: "en", hreflang: "en" },
  { site: "global", locale: "ru", hreflang: "ru" },
  { site: "global", locale: "ar", hreflang: "ar" },
];

/** x-default: the English page on dicta.live; then, if a page has none, the first member that exists. */
const X_DEFAULT_ORDER: readonly [SiteId, Locale][] = [
  ["global", "en"],
  ["uz", "uz"],
  ["uz", "en"],
  ["global", "ru"],
  ["uz", "ru"],
  ["global", "ar"],
];

/** Locale-prefixed, slashed path of a bare route on a given site ("/pricing" -> "/ru/pricing/"). */
export function sitePath(site: SiteId, bare: string, locale: Locale): string {
  const cfg = SITES[site];
  const clean = bare === "/" ? "" : bare.replace(/\/+$/, "");
  const prefix = locale === cfg.defaultLocale ? "" : `/${locale}`;
  const p = `${prefix}${clean}`;
  return p === "" ? "/" : /\.[a-z0-9]+$/i.test(p) ? p : `${p}/`;
}

export function siteUrl(site: SiteId, bare: string, locale: Locale): string {
  return `${SITES[site].url}${sitePath(site, bare, locale)}`;
}

/** Routes only some sites build. The global site has no public offer (a UZ legal instrument). */
function routeOnSite(bare: string, site: SiteId): boolean {
  if (/^\/offer\/?$/.test(bare)) return SITES[site].publicOffer;
  return true;
}

/**
 * Every member of the cluster that has this page, as absolute URLs.
 *
 * `bare` is the page's route without a locale prefix. `perLocale`, when given,
 * names the bare route per locale for pages whose language versions differ
 * (blog posts have their own slug per language; a listing exists only in
 * languages that have posts); a locale missing from it has no version. Both
 * builds call this with the same inputs for the same page, so the cluster is
 * the same on every member and therefore reciprocal.
 */
export function hreflangCluster(
  bare: string,
  perLocale?: Partial<Record<Locale, string>>,
): { hreflang: string; href: string }[] {
  const has = (site: SiteId, locale: Locale) => {
    if (!(SITES[site].locales as readonly string[]).includes(locale)) return null;
    const route = perLocale ? perLocale[locale] : bare;
    if (route === undefined || !routeOnSite(route, site)) return null;
    return siteUrl(site, route, locale);
  };
  const out: { hreflang: string; href: string }[] = [];
  for (const m of HREFLANG_CLUSTER) {
    const href = has(m.site, m.locale);
    if (href) out.push({ hreflang: m.hreflang, href });
  }
  for (const [site, locale] of X_DEFAULT_ORDER) {
    const href = has(site, locale);
    if (href) {
      out.push({ hreflang: "x-default", href });
      break;
    }
  }
  return out;
}

// The shell's menus as data: the desktop mega menus, the mobile accordions and
// the footer columns all render from this, so a product added to the registry
// shows up in every one of them.
import type { Locale } from "../i18n/locales";
import { localePath } from "../i18n/utils";
import { NAV, type ResourceKey, type SizeKey } from "../i18n/pages/nav";
import { USE_CASE_SLUGS } from "../i18n/pages/use-cases";
import { PRODUCTS, productRoute, type IconName, type PageKey, type ProductGroup } from "./products";

export interface NavLink {
  href: string;
  label: string;
  line?: string;
  icon?: IconName;
  /** data-analytics-item */
  item: string;
}

export interface NavSection {
  title?: string;
  links: NavLink[];
}

export type MenuKey = "products" | "ai" | "solutions" | "resources";

export interface NavMenu {
  key: MenuKey;
  label: string;
  sections: NavSection[];
  /** Bare routes that mark this menu as the section the page is in. */
  owns: string[];
}

const GROUPS: readonly ProductGroup[] = ["meet", "capture", "ai", "platform"];
const RESOURCES: readonly { key: ResourceKey; path: string }[] = [
  { key: "blog", path: "/blog" },
  { key: "help", path: "/help" },
  { key: "developers", path: "/developers" },
  { key: "security", path: "/security" },
  { key: "whatsNew", path: "/whats-new" },
  { key: "compare", path: "/compare" },
];
const SIZES: readonly { key: SizeKey; path: string }[] = [
  { key: "individuals", path: "/pricing" },
  { key: "teams", path: "/pricing#business" },
  { key: "enterprise", path: "/enterprise" },
];

const item = (key: PageKey) => key.replace("/", "_");

export function productLink(key: PageKey, locale: Locale, icon?: IconName): NavLink {
  const c = NAV[locale].items[key];
  return { href: localePath(productRoute(key), locale), label: c.name, line: c.line, icon, item: item(key) };
}

/** Products by group, in registry order. */
export function productSections(locale: Locale): (NavSection & { group: ProductGroup })[] {
  const n = NAV[locale];
  return GROUPS.map((group) => ({
    group,
    title: n.groups[group],
    links: PRODUCTS.filter((p) => p.group === group).map((p) => productLink(p.key, locale, p.icon)),
  }));
}

export function solutionSections(locale: Locale): NavSection[] {
  const n = NAV[locale];
  return [
    {
      title: n.byTeam,
      links: USE_CASE_SLUGS.map((s) => ({
        href: localePath(`/solutions/${s}`, locale),
        label: n.solutionNames[s],
        item: `solution_${s.replace(/-/g, "_")}`,
      })),
    },
    {
      title: n.bySize,
      links: SIZES.map((s) => ({ href: localePath(s.path, locale), label: n.sizes[s.key], item: `size_${s.key}` })),
    },
  ];
}

export function resourceLinks(locale: Locale): NavLink[] {
  const n = NAV[locale];
  return RESOURCES.map((r) => ({
    href: localePath(r.path, locale),
    label: n.resourceItems[r.key].name,
    line: n.resourceItems[r.key].line,
    item: r.key === "whatsNew" ? "whats_new" : r.key,
  }));
}

export function navMenus(locale: Locale): NavMenu[] {
  const n = NAV[locale];
  const ai = PRODUCTS.filter((p) => p.group === "ai").map((p) => {
    const l = productLink(p.key, locale, p.icon);
    return p.key === "ai" ? { ...l, label: n.aiOverview } : l;
  });
  return [
    {
      key: "products",
      label: n.products,
      sections: productSections(locale),
      owns: ["/products"],
    },
    { key: "ai", label: n.ai, sections: [{ links: ai }], owns: ["/ai"] },
    { key: "solutions", label: n.solutions, sections: solutionSections(locale), owns: ["/solutions", "/enterprise"] },
    {
      key: "resources",
      label: n.resources,
      sections: [{ links: resourceLinks(locale) }],
      owns: RESOURCES.map((r) => r.path),
    },
  ];
}

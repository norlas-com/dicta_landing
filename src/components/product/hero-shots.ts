// The LCP screenshot of each product hero: which capture, at which `sizes`.
// The hero renders it (LocalShot eager) and ProductPage preloads the very same
// srcset from <head> (lib/shot-image.ts). Both read the sizes from here, so
// they cannot drift apart. null: the hero is pure HTML, nothing to preload.
import type { Locale } from "../../i18n/locales";
import type { ProductPageCopy } from "../../i18n/pages/products/types";
import type { PageKey } from "../../lib/products";
import { hasOwnShot, pickShot } from "../../lib/product-shots";
import type { ShotName } from "../../lib/shot-names";

export const HERO_SIZES = {
  wide: "(min-width: 1152px) 1100px, 100vw",
  meetings: "(min-width: 1024px) 620px, 100vw",
  apps: "(min-width: 1152px) 620px, 100vw",
  recorderPhone: "230px",
  /** The shared PageHero (ShotStage). */
  page: "(min-width: 1024px) 560px, 100vw",
} as const;

export interface HeroShot {
  name: ShotName;
  sizes: string;
  mobile: boolean;
}

const isPhone = (name: ShotName) => name.startsWith("m-") || name === "watch";

/** The hero's eager screenshot for a product page, or null when it has none. */
export function heroShot(key: PageKey, copy: ProductPageCopy, locale: Locale, hasCustomHero: boolean): HeroShot | null {
  const name = copy.heroShot;
  if (!hasCustomHero) {
    if (!name) return null;
    const picked = pickShot(name, locale);
    return { name: picked, sizes: HERO_SIZES.page, mobile: isPhone(picked) };
  }
  switch (key) {
    case "notetaker":
    case "webinars":
      return name ? { name, sizes: HERO_SIZES.wide, mobile: false } : null;
    case "meetings":
      return name ? { name, sizes: HERO_SIZES.meetings, mobile: false } : null;
    case "apps":
      return name ? { name, sizes: HERO_SIZES.apps, mobile: false } : null;
    case "recorder":
      return name && hasOwnShot(name, locale) ? { name, sizes: HERO_SIZES.recorderPhone, mobile: true } : null;
    default:
      return null;
  }
}

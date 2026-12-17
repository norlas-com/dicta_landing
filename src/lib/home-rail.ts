// The home page product rail: which cards, in what order, and what each card
// shows. Real screenshots in the page's language where they exist; for the
// three surfaces with no capture yet (live translation subtitles, the
// dictation keyboard, the Apple Watch outside Uzbek) the card draws a small
// HTML crop of that UI instead, never a screenshot in another language.
import { getImage } from "astro:assets";
import type { Locale } from "../i18n/locales";
import { localePath } from "../i18n/utils";
import { PRODUCTS, productRoute, type PageKey } from "./products";
import { shotFor } from "./shots";
import { hasOwnShot, pickShot } from "./product-shots";
import type { ShotName } from "./shot-names";

/** Rail order: the products people come for first, then the rest by group. */
const ORDER: PageKey[] = [
  "meetings",
  "notetaker",
  "recorder",
  "ai",
  "webinars",
  "live-translation",
  "transcribe",
  "dictation-keyboard",
  "apps",
  "apple-watch",
  "integrations",
];

/** The screenshot each card wants (phone captures fall back to the web view of
 *  the same thing in the same language, see pickShot). */
const WANT: Partial<Record<PageKey, ShotName>> = {
  meetings: "room",
  notetaker: "m-notetaker",
  recorder: "m-recording",
  ai: "m-recap",
  webinars: "webinar",
  transcribe: "upload",
  apps: "meetings-list",
  integrations: "integrations",
};

export type CardVisual =
  | { kind: "web" | "desktop" | "phone" | "watch"; src: string; srcset?: string; width: number; height: number }
  | { kind: "live" | "keyboard" | "watch-ui" };

export interface RailCard {
  key: PageKey;
  href: string;
  visual: CardVisual;
}

// CSS widths of the screenshot inside a 288px card (see ProductRail.astro).
const WEB_W = 460;
const PHONE_W = 150;

async function image(name: ShotName, locale: Locale, cssWidth: number, lead: boolean) {
  const src = shotFor(name, locale);
  const height = Math.round((cssWidth * src.height) / src.width);
  if (lead) {
    // The LCP candidate: one 2x file so the <link rel="preload"> in <head>
    // names exactly the URL the <img> will request.
    const img = await getImage({ src, width: cssWidth * 2, format: "webp" });
    return { src: img.src, width: cssWidth, height };
  }
  const img = await getImage({ src, width: cssWidth, densities: [1, 2], format: "webp" });
  return { src: img.src, srcset: img.srcSet.attribute, width: cssWidth, height };
}

export function railKeys(): PageKey[] {
  const known = new Set(PRODUCTS.map((p) => p.key));
  return ORDER.filter((k) => known.has(k));
}

export async function railCards(locale: Locale): Promise<RailCard[]> {
  const cards: RailCard[] = [];
  for (const [i, key] of railKeys().entries()) {
    const href = localePath(productRoute(key), locale);
    const lead = i === 0;
    let visual: CardVisual;
    if (key === "live-translation") visual = { kind: "live" };
    else if (key === "dictation-keyboard") visual = { kind: "keyboard" };
    else if (key === "apple-watch") {
      visual = hasOwnShot("watch", locale)
        ? { kind: "watch", ...(await image("watch", locale, PHONE_W, lead)) }
        : { kind: "watch-ui" };
    } else {
      const want = WANT[key]!;
      const name = pickShot(want, locale);
      const phone = name.startsWith("m-");
      const kind = phone ? "phone" : key === "apps" ? "desktop" : "web";
      visual = { kind, ...(await image(name, locale, phone ? PHONE_W : WEB_W, lead)) };
    }
    cards.push({ key, href, visual });
  }
  return cards;
}

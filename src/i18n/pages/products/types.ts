// Copy shape for the product pages (/products/* and /ai/*). One module per
// page, each holding all four locales; src/i18n/pages/products/index.ts
// registers them.
import type { Locale } from "../../locales";
import type { ShotName } from "../../../lib/shot-names";
import type { UseCaseSlug } from "../use-cases";
import type { PageKey } from "../../../lib/products";

export interface FaqItem {
  q: string;
  a: string;
}

export type Section =
  | { kind: "featureRow"; title: string; body: string; points?: string[]; shot: ShotName; shotAlt: string; flip?: boolean }
  | { kind: "steps"; title: string; steps: { t: string; d: string }[] }
  | { kind: "benefits"; title: string; items: { t: string; d: string }[] }
  | { kind: "signature" };

export interface ProductPageCopy {
  name: string;
  menuLine: string;
  card: string;
  metaTitle: string;
  metaDesc: string;
  h1: string;
  sub: string;
  /** Absent when a custom HTML hero (registry HEROES) draws the visual instead of a screenshot. */
  heroShot?: ShotName;
  heroShotAlt: string;
  /** Optional phone capture shown beside the hero shot (same-language only). */
  heroPhoneShot?: ShotName;
  heroPhoneAlt?: string;
  heroCta: { label: string; href: "app" | "download" | "contact" };
  sections: Section[];
  signature: Record<string, unknown>;
  faq: FaqItem[];
  solutions: UseCaseSlug[];
  /** Closing call to action. Without `secondary`, the second button is "Contact sales". */
  final?: { title: string; body: string; secondary?: { label: string; to: PageKey } };
}

export type ProductCopyModule = Record<Locale, ProductPageCopy>;

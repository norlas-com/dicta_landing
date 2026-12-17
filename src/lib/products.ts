// Product registry: single source of truth for the /products and /ai pages,
// the menu order, related links and legacy 301s.
import { USE_CASE_SLUGS } from "../i18n/pages/use-cases.ts";
import type { ShotName } from "./shot-names.ts";

export const PRODUCT_SLUGS = ["meetings", "webinars", "live-translation", "notetaker", "recorder", "transcribe", "dictation-keyboard", "apps", "apple-watch", "integrations"] as const;
export type ProductSlug = (typeof PRODUCT_SLUGS)[number];
export const AI_SLUGS = ["summaries", "tasks", "ask"] as const;
export type AiSlug = (typeof AI_SLUGS)[number];
export type PageKey = ProductSlug | `ai/${AiSlug}` | "ai";
export type ProductGroup = "meet" | "capture" | "ai" | "platform";
export type IconName = "video" | "broadcast" | "languages" | "bot" | "mic" | "file-audio" | "keyboard" | "sparkles" | "list-checks" | "message-question" | "devices" | "watch" | "plug";

export interface ProductEntry {
  key: PageKey;
  group: ProductGroup;
  route: string;
  icon: IconName;
  /** Card screenshot; absent when the product has no web capture (HTML or phone-only visuals). */
  shot?: ShotName;
  related: PageKey[];
  /** schema.org operatingSystem for the SoftwareApplication JSON-LD, and the
   *  "Platforms" line of the page's At a glance facts. As the page copy states. */
  os: string;
  /** True when the product needs a paid plan: the JSON-LD then omits `offers` (no free price). */
  paidOnly?: boolean;
}

export function productRoute(key: PageKey): string {
  return key === "ai" || key.startsWith("ai/") ? `/${key}/` : `/products/${key}/`;
}

function entry(key: PageKey, group: ProductGroup, icon: IconName, shot: ShotName | null, related: PageKey[], os = "Web", paidOnly = false): ProductEntry {
  return { key, group, route: productRoute(key), icon, ...(shot ? { shot } : {}), related, os, ...(paidOnly ? { paidOnly } : {}) };
}

export const PRODUCTS: readonly ProductEntry[] = [
  entry("meetings", "meet", "video", "room", ["webinars", "live-translation", "ai/summaries"], "Web, iOS, Android, macOS, Windows"),
  entry("webinars", "meet", "broadcast", "webinar", ["meetings", "live-translation", "ai/summaries"], "Web", true),
  entry("live-translation", "meet", "languages", null, ["meetings", "webinars", "transcribe"], "Web", true),
  entry("notetaker", "capture", "bot", "notetaker-status", ["meetings", "ai/summaries", "ai/tasks"], "Web, iOS, Android"),
  entry("recorder", "capture", "mic", "m-recording", ["transcribe", "apps", "ai/summaries"], "iOS, Android, watchOS"),
  entry("transcribe", "capture", "file-audio", "upload", ["recorder", "ai/summaries", "ai/ask"]),
  entry("dictation-keyboard", "capture", "keyboard", null, ["recorder", "apps", "transcribe"], "iOS, Android"),
  entry("ai", "ai", "sparkles", "recap", ["ai/summaries", "ai/tasks", "ai/ask"], "Web, iOS, Android"),
  entry("ai/summaries", "ai", "sparkles", "recap", ["ai/tasks", "ai/ask", "meetings"], "Web, iOS, Android"),
  entry("ai/tasks", "ai", "list-checks", "tasks", ["ai/summaries", "integrations", "notetaker"], "Web, iOS, Android"),
  entry("ai/ask", "ai", "message-question", "ask", ["ai/summaries", "transcribe", "meetings"], "Web, iOS, Android", true),
  entry("apps", "platform", "devices", "meetings-list", ["recorder", "dictation-keyboard", "apple-watch"], "Web, iOS, Android, macOS, Windows, watchOS"),
  entry("apple-watch", "platform", "watch", "watch", ["recorder", "apps", "dictation-keyboard"], "watchOS"),
  entry("integrations", "platform", "plug", "integrations", ["ai/tasks", "notetaker", "apps"], "Web", true),
];

export const LEGACY_REDIRECTS: readonly (readonly [from: string, to: string])[] = [
  ["/features/", "/products/"],
  ["/features/meeting-room/", productRoute("meetings")],
  ["/features/webinars/", productRoute("webinars")],
  ["/features/notetaker-bot/", productRoute("notetaker")],
  ["/features/offline-recording/", productRoute("recorder")],
  ["/features/upload/", productRoute("transcribe")],
  ["/features/transcription/", productRoute("transcribe")],
  ["/features/desktop-app/", productRoute("apps")],
  ["/features/ai-summary/", productRoute("ai/summaries")],
  ["/features/ai-chat/", productRoute("ai/ask")],
  ["/features/tasks-integrations/", productRoute("integrations")],
  ["/use-cases/", "/solutions/"],
  ...USE_CASE_SLUGS.map((s) => [`/use-cases/${s}/`, `/solutions/${s}/`] as const),
  ["/faq/", "/help/"],
];

/** `_redirects` lines for each locale prefix: slashed and unslashed source, 301. */
export function redirectLines(prefixes: readonly string[]): string[] {
  const lines: string[] = [];
  for (const p of prefixes) {
    for (const [from, to] of LEGACY_REDIRECTS) {
      const dest = `${p}${to}`;
      lines.push(`${p}${from} ${dest} 301`);
      lines.push(`${p}${from.replace(/\/$/, "")} ${dest} 301`);
    }
  }
  return lines;
}

// Which product page a blog post points to. Pure (no astro:content), so unit
// tests can import it; src/lib/blog.ts re-exports it.
import type { PageKey } from "./products.ts";

interface PostLike {
  data: { product?: PageKey; topic: string; tags: readonly string[] };
}

// Tags are written per language, so match on stems. First rule that hits wins.
const TAG_RULES: readonly (readonly [RegExp, PageKey])[] = [
  [/webinar|вебинар|vebinar/i, "webinars"],
  [/\bmcp\b|integrat|интеграц/i, "integrations"],
  [/desktop/i, "apps"],
  [/offline|офлайн|oflayn/i, "recorder"],
  [/zoom|google-meet|\bmeet\b|teams|\bbot\b|бот/i, "notetaker"],
  [/referral|реферал|приглаш|taklif|invite/i, "meetings"],
  // "meetings, agenda" in en and its ru/uz twins (совещания, majlis, kun-tartibi).
  [/\bmeetings?\b|совещани|встреч|majlis|uchrashuv|agenda|повестк|kun-tartibi/i, "meetings"],
  [/transcri|транскриб|transkrip/i, "transcribe"],
];

const TOPIC_DEFAULT: Record<string, PageKey> = {
  education: "recorder",
  comparisons: "notetaker",
  guides: "meetings",
};

export function productForPost(post: PostLike): PageKey {
  if (post.data.product) return post.data.product;
  for (const [re, key] of TAG_RULES) {
    if (post.data.tags.some((t) => re.test(t))) return key;
  }
  return TOPIC_DEFAULT[post.data.topic] ?? "meetings";
}

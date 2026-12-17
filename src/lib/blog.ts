import { existsSync } from "node:fs";
import { join } from "node:path";
import { getCollection, type CollectionEntry } from "astro:content";
import { LOCALES, type Locale } from "../i18n/locales";
import { localePath } from "../i18n/utils";
import { TOPICS, type Topic } from "./blog-topics";

export { TOPICS, type Topic };
export { productForPost } from "./blog-product";

export type Post = CollectionEntry<"blog">;

/** Published posts of one language, newest first. Empty (never throws) when a locale has none. */
export async function postsFor(locale: Locale): Promise<Post[]> {
  const all = await getCollection("blog", (p) => !p.data.draft && p.data.lang === locale);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Every published post in a language THIS build ships (dicta.live drops uz). */
export async function sitePosts(): Promise<Post[]> {
  const all = await getCollection(
    "blog",
    (p) => !p.data.draft && (LOCALES as readonly string[]).includes(p.data.lang),
  );
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/**
 * Every published post in every language, on either site. hreflang spans both
 * hosts (lib/seo.ts), so a page must know the language versions the OTHER
 * build ships too (dicta.uz has no Arabic, dicta.live no Uzbek).
 */
export async function allPosts(): Promise<Post[]> {
  return getCollection("blog", (p) => !p.data.draft);
}

/** Bare route of each language version of a post, any site: hreflang input for Layout. */
export async function postAlternates(post: Post): Promise<Partial<Record<Locale, string>>> {
  const out: Partial<Record<Locale, string>> = {};
  for (const p of await allPosts()) {
    if (p.data.translationKey === post.data.translationKey) out[p.data.lang] = `/blog/${p.data.slug}`;
  }
  return out;
}

/** Bare route of a blog listing in each language that has posts in it (optionally of one topic). */
export async function listingAlternates(topic?: Topic): Promise<Partial<Record<Locale, string>>> {
  const out: Partial<Record<Locale, string>> = {};
  for (const p of await allPosts()) {
    if (!topic || p.data.topic === topic) out[p.data.lang] = topic ? `/blog/topic/${topic}` : "/blog";
  }
  return out;
}

export function postPath(post: Post): string {
  return localePath(`/blog/${post.data.slug}`, post.data.lang);
}

export function topicPath(topic: Topic, locale: Locale): string {
  return localePath(`/blog/topic/${topic}`, locale);
}

/** Topics that have at least one published post in this language, in chip order. */
export function topicsIn(posts: Post[]): Topic[] {
  return TOPICS.filter((t) => posts.some((p) => p.data.topic === t));
}

/** The other-language versions of a post that this build ships. */
export async function translationsOf(post: Post): Promise<Partial<Record<Locale, Post>>> {
  const out: Partial<Record<Locale, Post>> = {};
  for (const p of await sitePosts()) {
    if (p.data.translationKey === post.data.translationKey) out[p.data.lang] = p;
  }
  return out;
}

/** Same-language posts: same topic first, then most shared tags, then newest. */
export async function relatedPosts(post: Post, limit = 3): Promise<Post[]> {
  const tags = new Set(post.data.tags);
  return (await postsFor(post.data.lang))
    .filter((p) => p.id !== post.id)
    .map((p) => ({
      p,
      score: (p.data.topic === post.data.topic ? 100 : 0) + p.data.tags.filter((t) => tags.has(t)).length,
    }))
    .sort((a, b) => b.score - a.score || b.p.data.date.valueOf() - a.p.data.date.valueOf())
    .slice(0, limit)
    .map((x) => x.p);
}

/** Whole minutes to read, at ~200 wpm (180 for Arabic). Never below 1. */
export function readingMinutes(body: string | undefined, locale: Locale): number {
  const words = (body ?? "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`|\-\[\]()]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / (locale === "ar" ? 180 : 200)));
}

export function formatDate(d: Date, locale: Locale): string {
  const tag = { uz: "uz-UZ", ru: "ru-RU", en: "en-US", ar: "ar" }[locale];
  try {
    return d.toLocaleDateString(tag, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  } catch {
    return d.toISOString().slice(0, 10);
  }
}

/**
 * The AVIF twin of a public .webp cover (scripts/blog-covers.mjs makes them),
 * or undefined when there is none. Pages serve it first through <picture>.
 */
export function coverAvif(cover: string | undefined): string | undefined {
  if (!cover || !cover.endsWith(".webp")) return undefined;
  const avif = cover.replace(/\.webp$/, ".avif");
  return existsSync(join(process.cwd(), "public", avif)) ? avif : undefined;
}

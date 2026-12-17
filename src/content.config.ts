import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { TOPICS } from "./lib/blog-topics";
import { PRODUCTS, type PageKey } from "./lib/products";
import { TITLE_MAX, titleWithBrand } from "./lib/seo";

// Blog posts live in src/content/blog/<lang>/<slug>.md (see docs/blog-authoring.md).
// `slug` becomes the entry id, so it must be unique across ALL languages; use a
// Latin, keyword-bearing slug per language. `translationKey` ties the language
// versions of one article together (hreflang + the "also available in" links).
// `topic` is the one section a post is filed under (/blog/topic/<topic>); the
// list lives in src/lib/blog-topics.ts so the index chips and routes share it.
// `faq` mirrors a post's visible FAQ section and becomes FAQPage JSON-LD.
// `seoTitle` is the <title>/og:title when the H1 (`title`) would make it longer
// than 60 characters with the " | Dicta" suffix; the H1 keeps `title`.
const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string().max(200),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    lang: z.enum(["uz", "ru", "en", "ar"]),
    slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "lowercase latin letters, digits and dashes only"),
    translationKey: z.string(),
    topic: z.enum(TOPICS),
    // Product page the post points to; else derived from topic and tags (productForPost).
    product: z.enum(PRODUCTS.map((p) => p.key) as [PageKey, ...PageKey[]]).optional(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    draft: z.boolean().default(false),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }).superRefine((d, ctx) => {
    // Search snippet limits, checked when a post goes live (drafts may be rough).
    if (d.draft) return;
    const n = (s: string) => [...s].length;
    const full = titleWithBrand(d.seoTitle ?? d.title);
    if (n(full) > TITLE_MAX)
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["seoTitle"],
        message: `<title> "${full}" is ${n(full)} characters; set a seoTitle of at most ${TITLE_MAX} with the " | Dicta" suffix`,
      });
    if (n(d.title) > 70)
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["title"], message: `the H1 is ${n(d.title)} characters (max 70)` });
    if (n(d.description) < 70 || n(d.description) > 155)
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["description"], message: `meta description is ${n(d.description)} characters (want 70-155)` });
  }),
});

export const collections = { blog };

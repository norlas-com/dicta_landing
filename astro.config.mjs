// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import { execFileSync } from "node:child_process";
import { access, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { SITE } from "./site.config.mjs";

/**
 * When the site's non-blog content last changed: the newest commit touching
 * anything but blog posts. Every deploy rebuilds the whole site, so build time
 * would tell search engines every page changed on every deploy, and they learn
 * to ignore lastmod. Falls back to build time when git history is unavailable.
 */
function siteContentDate() {
  try {
    const iso = execFileSync(
      "git",
      ["log", "-1", "--format=%cI", "--", "src", "public", ":(exclude)src/content/blog"],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    ).trim();
    if (iso) return new Date(iso).toISOString();
  } catch {}
  return new Date().toISOString();
}

/**
 * The copy files a route's words come from, for its sitemap lastmod. Markup
 * and styling (components, layout, CSS) are left out on purpose: a restyle
 * does not change what a page says, and dating every page by the last CSS
 * commit is how lastmod stops being believed. First match wins; routes not
 * listed (and builds without git history) use siteContentDate().
 * @type {[RegExp, string[]][]}
 */
const ROUTE_SOURCES = [
  [/^\/$/, ["src/i18n/pages/home.ts", "src/i18n/pages/home-meta.ts", "src/i18n/pages/facts.ts", "src/i18n/ui.ts"]],
  [/^\/products\/$/, ["src/i18n/pages/products/products-index.ts", "src/i18n/pages/nav.ts"]],
  [/^\/products\/([^/]+)\/$/, ["src/i18n/pages/products/$1.ts", "src/i18n/pages/facts.ts", "src/lib/products.ts"]],
  [/^\/ai\/$/, ["src/i18n/pages/products/ai-overview.ts", "src/i18n/pages/facts.ts", "src/lib/products.ts"]],
  [/^\/ai\/([^/]+)\/$/, ["src/i18n/pages/products/ai-$1.ts", "src/i18n/pages/facts.ts", "src/lib/products.ts"]],
  [/^\/solutions\/$/, ["src/i18n/pages/solutions.ts", "src/i18n/pages/use-cases.ts"]],
  [/^\/solutions\/[^/]+\/$/, ["src/i18n/pages/solutions.ts", "src/i18n/pages/solution-body.ts", "src/i18n/pages/use-cases.ts"]],
  [/^\/compare\//, ["src/i18n/pages/compare.ts"]],
  [/^\/(pricing|contact-sales|about|enterprise|security|developers|whats-new)\/$/, ["src/i18n/pages/$1.ts"]],
  // The shared FAQ, the download labels and the legal texts live in ui.ts.
  [/^\/help\/$/, ["src/i18n/pages/help.ts", "src/i18n/ui.ts"]],
  [/^\/download\/$/, ["src/i18n/pages/download-apps.ts", "src/i18n/ui.ts"]],
  [/^\/(privacy|terms|offer)\/$/, ["src/i18n/ui.ts"]],
];

/** @type {Map<string, string | null>} */
const gitDateCache = new Map();
/** Newest commit date touching any of the paths, or null. Cached per path set. @param {string[]} paths */
function gitDate(paths) {
  const key = paths.join("\n");
  if (!gitDateCache.has(key)) {
    let iso = null;
    try {
      iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...paths], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim() || null;
    } catch {}
    gitDateCache.set(key, iso ? new Date(iso).toISOString() : null);
  }
  return gitDateCache.get(key) ?? null;
}

/** lastmod of a non-blog route from the history of its own sources. @param {string} bare */
function routeContentDate(bare) {
  for (const [re, files] of ROUTE_SOURCES) {
    const m = bare.match(re);
    if (!m) continue;
    return gitDate(files.map((f) => f.replace("$1", m[1] ?? "")));
  }
  return null;
}

/**
 * The page's own date, read from the built HTML: a post's dateModified, or for
 * a blog listing the newest post it shows (<time datetime>). Null for pages
 * that carry no dates.
 * @param {string} html
 */
function pageContentDate(html) {
  const dates = [
    ...[...html.matchAll(/"dateModified":"([^"]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/<time[^>]*\sdatetime="([^"]+)"/g)].map((m) => m[1]),
  ]
    .map((d) => new Date(d))
    .filter((d) => !Number.isNaN(d.getTime()));
  if (!dates.length) return null;
  return new Date(Math.max(...dates.map((d) => d.getTime()))).toISOString();
}

/**
 * @astrojs/sitemap only writes sitemap-index.xml + sitemap-0.xml, but
 * /sitemap.xml is where people, SEO tools and Yandex look first. Publish a
 * plain, readable urlset there: <loc> + <lastmod> per page, nothing else.
 * hreflang alternates live in every page's <head>, and sitemap-0.xml repeats
 * them as xhtml:link.
 *
 * Both sitemaps get the same treatment, decided from the built page itself:
 * a page marked noindex is dropped (a sitemap must list only pages we want
 * indexed), and lastmod is the page's real content date, not build time: the
 * dates the page shows (blog), else the last commit to the route's own
 * sources (ROUTE_SOURCES), else the site's.
 * @type {import("astro").AstroIntegration}
 */
const flatSitemap = {
  name: "flat-sitemap",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      const out = fileURLToPath(dir);
      // A second chunk means sitemap-0 is no longer the whole site.
      const split = await access(out + "sitemap-1.xml").then(() => true, () => false);
      if (split) throw new Error("sitemap split into chunks; /sitemap.xml would be partial");
      const chunk = await readFile(out + "sitemap-0.xml", "utf8");
      const entries = [...chunk.matchAll(/<url><loc>([^<]+)<\/loc>.*?<\/url>/gs)];
      if (!entries.length) throw new Error("no URLs found in sitemap-0.xml");
      const siteDate = siteContentDate();
      const prefixed = SITE.locales.filter((/** @type {string} */ l) => l !== SITE.defaultLocale);
      /** @param {string} path */
      const barePath = (path) => {
        const seg = path.split("/")[1];
        return prefixed.includes(seg) ? path.slice(seg.length + 1) || "/" : path;
      };

      /** @type {{ loc: string, lastmod: string }[]} */
      const kept = [];
      let rewritten = chunk;
      for (const [entry, loc] of entries) {
        const path = new URL(loc).pathname;
        const rel = path.replace(/^\//, "");
        const file =
          out + (/\.[a-z0-9]+$/i.test(rel) ? rel : `${rel}${rel && !rel.endsWith("/") ? "/" : ""}index.html`);
        const html = await readFile(file, "utf8").catch(() => {
          throw new Error(`sitemap lists ${loc} but ${file} was not built`);
        });
        if (/<meta name="robots" content="[^"]*noindex/i.test(html)) {
          rewritten = rewritten.replace(entry, "");
          continue;
        }
        const lastmod = pageContentDate(html) ?? routeContentDate(barePath(path)) ?? siteDate;
        kept.push({ loc, lastmod });
        // hreflang alternates exactly as the page's <head> declares them (one
        // cluster across dicta.uz and dicta.live, see src/lib/seo.ts).
        const head = html.slice(0, html.indexOf("</head>"));
        const links = [...head.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)]
          .map(([, lang, href]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`)
          .join("");
        rewritten = rewritten.replace(entry, `<url><loc>${loc}</loc><lastmod>${lastmod}</lastmod>${links}</url>`);
      }
      await writeFile(out + "sitemap-0.xml", rewritten);

      const urls = kept
        .map(({ loc, lastmod }) => `<url>\n<loc>${loc}</loc>\n<lastmod>${lastmod}</lastmod>\n</url>`)
        .join("\n");
      await writeFile(
        out + "sitemap.xml",
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
    },
  },
};

/**
 * `public/_redirects` is shared by both builds and names meet.dicta.uz. The
 * referral invite rule is the one that must follow the site: dicta.live/r/CODE
 * has to land on meet.dicta.live, so rewrite that single line in the output.
 * @type {import("astro").AstroIntegration}
 */
const referralRedirectHost = {
  name: "referral-redirect-host",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      if (SITE.appHost === "meet.dicta.uz") return;
      const file = fileURLToPath(dir) + "_redirects";
      const text = await readFile(file, "utf8");
      const next = text.replace("https://meet.dicta.uz/r/:splat", `https://${SITE.appHost}/r/:splat`);
      if (next === text) throw new Error("referral /r/* rule not found in _redirects");
      await writeFile(file, next);
    },
  },
};

/**
 * Cloudflare Pages 308s `/pricing` to `/pricing/`; internal links name the
 * slashed URL so readers and crawlers skip the hop. Mirrors withSlash() in
 * src/i18n/utils.ts: files and `?`/`#` suffixes keep their shape.
 * @param {string} href
 */
function slashed(href) {
  const m = /** @type {RegExpMatchArray} */ (href.match(/^([^?#]*)(.*)$/));
  if (m[1] === "" || m[1].endsWith("/") || /\.[a-z0-9]+$/i.test(m[1])) return href;
  return `${m[1]}/${m[2]}`;
}

/**
 * Blog posts are written once and built for both sites, so their links name
 * the dicta.uz layout: `/en/...` for English, `meet.dicta.uz` for the app.
 * On a site whose default locale is English (dicta.live), `/en/...` does not
 * exist, and the app lives on that site's own host. Rewrite both at build.
 * Internal links also get the trailing slash (see slashed()).
 */
/**
 * Blog posts: drops an empty <div data-product-slot> after the first block under
 * the 2nd H2 (the 1st if there is only one), where BlogPostPage moves the product
 * box. Posts without any H2 get no slot and keep the box at the end.
 */
function rehypeProductSlot() {
  /** @param {any} tree */
  return (tree) => {
    const kids = tree.children ?? [];
    /** @type {number[]} */
    const h2 = [];
    kids.forEach((/** @type {any} */ n, /** @type {number} */ i) => {
      if (n.type === "element" && n.tagName === "h2") h2.push(i);
    });
    if (h2.length === 0) return;
    const start = h2[1] ?? h2[0];
    let i = start + 1;
    while (i < kids.length && kids[i].type !== "element") i++;
    if (i >= kids.length || kids[i].tagName === "h2") return;
    kids.splice(i + 1, 0, { type: "element", tagName: "div", properties: { "data-product-slot": "" }, children: [] });
  };
}

/**
 * Blog posts: every image gets an alt (empty when the author gave none, so it
 * reads as decorative rather than as a file name) and, for files in public/,
 * its real width and height so the page does not shift while it loads. Images
 * imported from src/assets are sized by Astro's own image pipeline.
 */
function rehypeImageAttrs() {
  /** @param {any} tree */
  return async (tree) => {
    /** @type {any[]} */
    const imgs = [];
    /** @param {any} node */
    const walk = (node) => {
      if (node.type === "element" && node.tagName === "img") imgs.push(node);
      node.children?.forEach(walk);
    };
    walk(tree);
    for (const img of imgs) {
      const p = img.properties ?? (img.properties = {});
      if (p.alt === undefined) p.alt = "";
      const src = typeof p.src === "string" ? p.src : "";
      if (src.startsWith("/") && (p.width === undefined || p.height === undefined)) {
        const { default: sharp } = await import("sharp");
        const meta = await sharp(fileURLToPath(new URL(`./public${src}`, import.meta.url))).metadata();
        if (meta.width && meta.height) Object.assign(p, { width: meta.width, height: meta.height });
      }
      if (src.startsWith("/")) {
        p.loading ??= "lazy";
        p.decoding ??= "async";
      }
    }
  };
}

/** Markdown links that open a new tab never hand the opener (or the referrer) over. */
function rehypeBlankRel() {
  /** @param {any} node */
  const walk = (node) => {
    if (node.type === "element" && node.tagName === "a" && node.properties?.target === "_blank") {
      const rel = new Set([].concat(node.properties.rel ?? []).flatMap((r) => String(r).split(/\s+/)).filter(Boolean));
      rel.add("noopener");
      rel.add("noreferrer");
      node.properties.rel = [...rel];
    }
    node.children?.forEach(walk);
  };
  return walk;
}

function rehypeSiteLinks() {
  const prefix = `/${SITE.defaultLocale}/`;
  /** @param {any} node */
  const walk = (node) => {
    const href = node.type === "element" && node.tagName === "a" ? node.properties?.href : undefined;
    if (typeof href === "string") {
      if (href.startsWith(prefix)) node.properties.href = slashed(href.slice(prefix.length - 1));
      else if (href.startsWith("/")) node.properties.href = slashed(href);
      else node.properties.href = href.replace("https://meet.dicta.uz", `https://${SITE.appHost}`);
    }
    node.children?.forEach(walk);
  };
  return walk;
}

// Static marketing site (Cloudflare Pages). The functional app lives separately
// at meet.dicta.*. Built once per domain — see site.config.mjs — so canonical
// URLs, hreflang and the sitemap match the host they are served from. The
// default locale is unprefixed; the rest are path-prefixed. Design system
// ported from the Next.js app (Lora + Urbanist, indigo accent).
export default defineConfig({
  // Baked into canonical URLs, hreflang alternates and the sitemap, so it must
  // match the domain this build is served from. See site.config.mjs.
  site: SITE.url,
  trailingSlash: "ignore",
  markdown: { rehypePlugins: [rehypeSiteLinks, rehypeProductSlot, rehypeImageAttrs, rehypeBlankRel] },
  // Honor a harness-assigned port (preview tooling) while defaulting to 4321.
  server: { port: Number(process.env.PORT) || 4321, host: true },
  i18n: {
    defaultLocale: SITE.defaultLocale,
    locales: [...SITE.locales],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    // applyBaseStyles:false — we own the base layer in src/styles/global.css
    // (theme tokens, resets) rather than Tailwind's Preflight-only defaults.
    tailwind({ applyBaseStyles: false }),
    sitemap({
      // Placeholder: flatSitemap replaces it with each page's content date.
      lastmod: new Date(),
      // A redirect stub is not a page. Without this the global sitemap would
      // still advertise /offer, which is exactly what the redirect exists to
      // prevent. The 404 page is not a page either (and is noindex).
      filter: (page) =>
        !/\/404\/?$/.test(page) && (SITE.publicOffer || !page.includes("/offer")),
      // No i18n option: its alternates would be per-host and assume every page
      // exists under the same path in every locale (blog posts do not).
      // flatSitemap copies each page's own hreflang cluster instead.
    }),
    // After sitemap(), so sitemap-0.xml exists when this runs.
    flatSitemap,
    referralRedirectHost,
  ],
});

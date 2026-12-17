// Whole-site checks over both builds: the old routes are gone, the sitemap
// carries every product page, and internal links name the final URL (no hop
// through a 301 and no Cloudflare slash redirect). Build first:
//   npm run build:uz && npm run build:global

import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { SITES } from "../../site.config.mjs";
import { PRODUCTS, productRoute } from "../../src/lib/products.ts";
import { loadPage, findAll, attr } from "../lib/dom.mjs";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));

/** Every .html file under dist-<site>, as posix paths relative to it. */
function htmlFiles(site) {
  const dir = `${ROOT}dist-${site}`;
  const out = [];
  const walk = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const full = join(d, e.name);
      if (e.isDirectory()) walk(full);
      else if (e.name.endsWith(".html")) out.push(relative(dir, full).split(sep).join("/"));
    }
  };
  walk(dir);
  return out.sort();
}

// Redirect sources from public/_redirects: exact paths, and `/x/*` prefixes.
const rules = readFileSync(`${ROOT}public/_redirects`, "utf8")
  .split("\n")
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith("#"))
  .map((l) => l.split(/\s+/)[0]);
const exact = new Set(rules.filter((r) => !r.endsWith("*")));
const prefixes = rules.filter((r) => r.endsWith("*")).map((r) => r.slice(0, -1));
const isRedirected = (path) => exact.has(path) || prefixes.some((p) => path.startsWith(p));

/** The path of an internal href (site-relative or on the site's own origin), else null. */
function internalPath(href, origin) {
  if (!href || href.startsWith("#") || href.startsWith("//")) return null;
  let rest;
  if (href.startsWith("/")) rest = href;
  else if (href.startsWith(origin + "/") || href === origin) rest = href.slice(origin.length) || "/";
  else return null;
  return rest.replace(/[?#].*$/, "") || "/";
}

for (const [site, cfg] of Object.entries(SITES)) {
  const files = htmlFiles(site);
  const prefixOf = (l) => (l === cfg.defaultLocale ? "" : `/${l}`);

  test(`${site}: no page is built under features/, use-cases/ or faq/`, () => {
    const old = files.filter((f) => /^(?:[a-z]{2}\/)?(?:features|use-cases|faq)\//.test(f));
    assert.deepEqual(old, []);
  });

  test(`${site}: sitemap.xml lists every product route in every locale`, () => {
    const xml = readFileSync(`${ROOT}dist-${site}/sitemap.xml`, "utf8");
    const locs = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
    const missing = [];
    for (const l of cfg.locales) {
      for (const p of PRODUCTS) {
        const url = `${cfg.url}${prefixOf(l)}${productRoute(p.key)}`;
        if (!locs.has(url)) missing.push(url);
      }
    }
    assert.deepEqual(missing, []);
  });

  test(`${site}: internal links skip redirects and carry a trailing slash`, () => {
    const redirected = new Set();
    const unslashed = new Set();
    for (const f of files) {
      for (const a of findAll(loadPage(site, f), (e) => e.tagName === "a")) {
        const path = internalPath(attr(a, "href"), cfg.url);
        if (!path) continue;
        if (isRedirected(path)) redirected.add(`${f} -> ${path}`);
        // Files (an extension on the last segment) keep their shape.
        if (!path.endsWith("/") && !/\.[a-z0-9]+$/i.test(path)) unslashed.add(`${f} -> ${path}`);
      }
    }
    assert.deepEqual([...redirected], [], "internal links that hit a redirect");
    assert.deepEqual([...unslashed], [], "internal links without a trailing slash");
  });
}

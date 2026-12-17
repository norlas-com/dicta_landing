// Blog posts keep their H1s and each gets one product box. The one exception:
// an H1 over 70 characters (the SEO audit's R-H1 limit) was shortened, and must
// now fit. Build first:
//   npm run build:uz && npm run build:global
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { loadPage, findAll, attr, textOf } from "../lib/dom.mjs";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
for (const site of ["uz", "global"]) {
  const pages = JSON.parse(readFileSync(`${ROOT}seo-baseline/pre-platform/${site}.json`, "utf8")).pages;
  const posts = Object.keys(pages).filter((r) => /(^|\/)blog\/[^/]+\/index\.html$/.test(r) && !r.includes("blog/topic/"));
  test(`${site}: found blog posts in the baseline`, () => assert.ok(posts.length > 0));
  for (const rel of posts) {
    test(`${site}/${rel}: H1 kept, one product box`, () => {
      const doc = loadPage(site, rel);
      const h1s = findAll(doc, (e) => e.tagName === "h1");
      assert.equal(h1s.length, 1);
      const base = pages[rel].headings.find((h) => h.level === 1);
      const h1 = textOf(h1s[0]).trim();
      if ([...base.text.trim()].length > 70) assert.ok([...h1].length <= 70, `H1 still over 70 characters: ${h1}`);
      else assert.equal(h1, base.text.trim());
      const boxes = findAll(doc, (e) => attr(e, "data-product-box") !== undefined);
      assert.equal(boxes.length, 1, "expected exactly one [data-product-box]");
      assert.ok(findAll(doc, (e) => attr(e, "data-post-rail") !== undefined).length >= 1);
    });
  }
}

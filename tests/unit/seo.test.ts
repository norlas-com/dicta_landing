import { test } from "node:test";
import assert from "node:assert/strict";
import { hreflangCluster, sitePath, titleWithBrand } from "../../src/lib/seo.ts";

test("titleWithBrand adds the brand once", () => {
  assert.equal(titleWithBrand("Pricing and plans"), "Pricing and plans | Dicta");
  assert.equal(titleWithBrand("About Dicta: who makes it"), "About Dicta: who makes it");
  assert.equal(titleWithBrand("Blog: AI meeting notes — Dicta"), "Blog: AI meeting notes | Dicta");
  assert.equal(titleWithBrand("Dictation keyboard"), "Dictation keyboard | Dicta");
  assert.equal(titleWithBrand("Dictadan soʻrang"), "Dictadan soʻrang");
});

test("sitePath prefixes non-default locales per site", () => {
  assert.equal(sitePath("uz", "/", "uz"), "/");
  assert.equal(sitePath("uz", "/pricing", "en"), "/en/pricing/");
  assert.equal(sitePath("global", "/pricing", "en"), "/pricing/");
  assert.equal(sitePath("global", "/", "ar"), "/ar/");
});

test("one cross-domain cluster, x-default on the English global page", () => {
  const c = hreflangCluster("/pricing");
  assert.deepEqual(
    c.map((a) => `${a.hreflang} ${a.href}`),
    [
      "uz-UZ https://dicta.uz/pricing/",
      "ru-UZ https://dicta.uz/ru/pricing/",
      "en-UZ https://dicta.uz/en/pricing/",
      "en https://dicta.live/pricing/",
      "ru https://dicta.live/ru/pricing/",
      "ar https://dicta.live/ar/pricing/",
      "x-default https://dicta.live/pricing/",
    ],
  );
});

test("pages one site lacks are left out", () => {
  // The public offer exists only on dicta.uz.
  const offer = hreflangCluster("/offer").map((a) => a.href);
  assert.ok(offer.every((h) => h.startsWith("https://dicta.uz/")), offer.join(", "));
  // A post without an English version: x-default falls back to the Uzbek page.
  const post = hreflangCluster("/blog/x", { uz: "/blog/x-uz", ru: "/blog/x-ru" });
  assert.deepEqual(
    post.map((a) => a.hreflang),
    ["uz-UZ", "ru-UZ", "ru", "x-default"],
  );
  assert.equal(post.at(-1)!.href, "https://dicta.uz/blog/x-uz/");
});

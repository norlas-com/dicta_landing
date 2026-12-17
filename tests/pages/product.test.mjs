// Structure checks for the product pages (/products/<slug>/). Build first:
//   npm run build:uz && npm run build:global

import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { loadPage, findAll, attr, textOf } from "../lib/dom.mjs";
import { PRODUCT_COPY } from "../../src/i18n/pages/products/index.ts";
import { PRODUCTS } from "../../src/lib/products.ts";

const tag = (node, name) => findAll(node, (e) => e.tagName === name);
const jsonLd = (doc) =>
  tag(doc, "script")
    .filter((s) => attr(s, "type") === "application/ld+json")
    .flatMap((s) => {
      const data = JSON.parse(s.childNodes.map((c) => c.value ?? "").join(""));
      return Array.isArray(data) ? data : [data];
    });
const ofType = (doc, type) => jsonLd(doc).filter((x) => x["@type"] === type);
const content = (doc) => findAll(doc, (e) => attr(e, "data-doc") !== undefined)[0];
// Page copy without the "Related reading" blog cards (their titles are blog content).
const ownText = (doc) => {
  const root = content(doc);
  const skip = new Set(findAll(root, (e) => attr(e, "data-fp-block") === "related_reading"));
  const walk = (n) => (skip.has(n) ? "" : n.value !== undefined ? n.value : (n.childNodes ?? []).map(walk).join(" "));
  return walk(root);
};

// Slugs a locale prefix and the page under test, per site.
const PAGES = [
  { site: "uz", rel: "products/notetaker/index.html", key: "notetaker", locale: "uz" },
  { site: "uz", rel: "ru/products/recorder/index.html", key: "recorder", locale: "ru" },
  { site: "uz", rel: "en/products/notetaker/index.html", key: "notetaker", locale: "en" },
  { site: "uz", rel: "products/recorder/index.html", key: "recorder", locale: "uz" },
  { site: "global", rel: "ar/products/notetaker/index.html", key: "notetaker", locale: "ar" },
  { site: "global", rel: "ar/products/recorder/index.html", key: "recorder", locale: "ar" },
  { site: "global", rel: "products/notetaker/index.html", key: "notetaker", locale: "en" },
  { site: "uz", rel: "products/meetings/index.html", key: "meetings", locale: "uz" },
  { site: "uz", rel: "en/products/webinars/index.html", key: "webinars", locale: "en" },
  { site: "global", rel: "ar/products/webinars/index.html", key: "webinars", locale: "ar" },
  { site: "uz", rel: "ru/products/live-translation/index.html", key: "live-translation", locale: "ru" },
  { site: "global", rel: "products/transcribe/index.html", key: "transcribe", locale: "en" },
  { site: "uz", rel: "products/dictation-keyboard/index.html", key: "dictation-keyboard", locale: "uz" },
  { site: "uz", rel: "ru/products/apps/index.html", key: "apps", locale: "ru" },
  { site: "global", rel: "ar/products/apple-watch/index.html", key: "apple-watch", locale: "ar" },
  { site: "uz", rel: "en/products/apple-watch/index.html", key: "apple-watch", locale: "en" },
  { site: "uz", rel: "products/integrations/index.html", key: "integrations", locale: "uz" },
  { site: "global", rel: "ar/products/apps/index.html", key: "apps", locale: "ar" },
  { site: "uz", rel: "ai/index.html", key: "ai", locale: "uz" },
  { site: "global", rel: "ai/index.html", key: "ai", locale: "en" },
  { site: "uz", rel: "ru/ai/summaries/index.html", key: "ai/summaries", locale: "ru" },
  { site: "uz", rel: "en/ai/tasks/index.html", key: "ai/tasks", locale: "en" },
  { site: "uz", rel: "en/ai/ask/index.html", key: "ai/ask", locale: "en" },
  { site: "global", rel: "ai/ask/index.html", key: "ai/ask", locale: "en" },
  { site: "global", rel: "ar/ai/ask/index.html", key: "ai/ask", locale: "ar" },
];

for (const { site, rel, key, locale } of PAGES) {
  const label = `${site}/${rel}`;
  const copy = PRODUCT_COPY[key][locale];

  test(`${label}: one H1 equal to the copy, title starts with metaTitle`, () => {
    const doc = loadPage(site, rel);
    const h1 = tag(doc, "h1");
    assert.equal(h1.length, 1, "expected exactly one <h1>");
    assert.equal(textOf(h1[0]), copy.h1);
    assert.ok(textOf(tag(doc, "title")[0]).startsWith(copy.metaTitle));
  });

  test(`${label}: SoftwareApplication, FAQPage (5-6) and BreadcrumbList JSON-LD`, () => {
    const doc = loadPage(site, rel);
    const app = ofType(doc, "SoftwareApplication");
    assert.equal(app.length, 1, "expected one SoftwareApplication");
    assert.equal(app[0].applicationCategory, "BusinessApplication");
    assert.ok(app[0].operatingSystem);
    // Paid-only products carry no free offer.
    if (PRODUCTS.find((p) => p.key === key).paidOnly) assert.equal(app[0].offers, undefined);
    else assert.equal(app[0].offers.price, "0");
    assert.ok(app[0].url.endsWith("/"));
    const faq = ofType(doc, "FAQPage");
    assert.equal(faq.length, 1, "expected one FAQPage");
    assert.ok(faq[0].mainEntity.length >= 5 && faq[0].mainEntity.length <= 6, `${faq[0].mainEntity.length} questions`);
    assert.equal(ofType(doc, "BreadcrumbList").length, 1, "expected one BreadcrumbList");
  });

  test(`${label}: hero and footer CTAs carry an analytics location`, () => {
    const doc = loadPage(site, rel);
    const slug = key.replace("/", "-");
    const loc = (l) => tag(content(doc), "a").filter((a) => attr(a, "data-analytics-location") === l && attr(a, "data-analytics-event") === "cta_clicked");
    assert.equal(loc(`product_${slug}_hero`).length, 1, "hero CTA");
    assert.equal(loc(`product_${slug}_footer`).length, 1, "footer CTA");
  });

  test(`${label}: at least two related-product links`, () => {
    const doc = loadPage(site, rel);
    const own = key;
    const hrefs = tag(content(doc), "a")
      .map((a) => attr(a, "href") ?? "")
      .filter((h) => /\/(products\/[a-z-]+|ai\/[a-z]+)\/$/.test(h) && !h.endsWith(`/products/${own}/`));
    assert.ok(new Set(hrefs).size >= 2, `related links: ${hrefs.join(", ")}`);
  });

  test(`${label}: every image has alt, width and height`, () => {
    const doc = loadPage(site, rel);
    // Page content only: the shell logo and the tracking pixel are decorative.
    const imgs = tag(content(doc), "img");
    // The keyboard page is HTML/CSS only: there is no keyboard capture.
    if (key !== "dictation-keyboard") assert.ok(imgs.length >= 1, "expected a screenshot");
    for (const img of imgs) {
      const src = attr(img, "src");
      assert.ok((attr(img, "alt") ?? "").trim().length > 0, `empty alt: ${src}`);
      assert.ok(attr(img, "width"), `no width: ${src}`);
      assert.ok(attr(img, "height"), `no height: ${src}`);
    }
  });

  test(`${label}: canonical with a trailing slash, no em dash`, () => {
    const doc = loadPage(site, rel);
    const canon = findAll(doc, (e) => e.tagName === "link" && attr(e, "rel") === "canonical");
    assert.equal(canon.length, 1);
    assert.ok(attr(canon[0], "href").endsWith("/"));
    assert.ok(!ownText(doc).includes("—"), "page copy has an em dash");
  });
}

// A phone capture appears in the hero only when that language has its own file
// (never an English phone on a Russian page). The phone is the hero image whose
// alt is the copy's phone alt.
const HERO_PHONES = [
  { site: "uz", rel: "products/recorder/index.html", key: "recorder", locale: "uz", shot: "m-recording", alt: (c) => c.heroShotAlt },
  { site: "uz", rel: "ru/products/recorder/index.html", key: "recorder", locale: "ru", shot: "m-recording", alt: (c) => c.heroShotAlt },
  { site: "uz", rel: "en/products/recorder/index.html", key: "recorder", locale: "en", shot: "m-recording", alt: (c) => c.heroShotAlt },
  { site: "global", rel: "ar/products/recorder/index.html", key: "recorder", locale: "ar", shot: "m-recording", alt: (c) => c.heroShotAlt },
  { site: "uz", rel: "products/notetaker/index.html", key: "notetaker", locale: "uz", shot: "m-notetaker", alt: (c) => c.heroPhoneAlt },
  { site: "uz", rel: "ru/products/notetaker/index.html", key: "notetaker", locale: "ru", shot: "m-notetaker", alt: (c) => c.heroPhoneAlt },
  { site: "uz", rel: "en/products/notetaker/index.html", key: "notetaker", locale: "en", shot: "m-notetaker", alt: (c) => c.heroPhoneAlt },
  { site: "global", rel: "ar/products/notetaker/index.html", key: "notetaker", locale: "ar", shot: "m-notetaker", alt: (c) => c.heroPhoneAlt },
  { site: "uz", rel: "products/apps/index.html", key: "apps", locale: "uz", shot: "m-recording", alt: (c) => c.heroPhoneAlt },
  { site: "uz", rel: "ru/products/apps/index.html", key: "apps", locale: "ru", shot: "m-recording", alt: (c) => c.heroPhoneAlt },
  { site: "uz", rel: "en/products/apps/index.html", key: "apps", locale: "en", shot: "m-recording", alt: (c) => c.heroPhoneAlt },
  { site: "global", rel: "ar/products/apps/index.html", key: "apps", locale: "ar", shot: "m-recording", alt: (c) => c.heroPhoneAlt },
];
for (const { site, rel, key, locale, shot, alt } of HERO_PHONES) {
  test(`${site}/${rel}: hero phone shown only when ${locale}/${shot}.png exists`, () => {
    const own = existsSync(new URL(`../../src/assets/shots/${locale}/${shot}.png`, import.meta.url));
    const doc = loadPage(site, rel);
    const hero = tag(content(doc), "section")[0];
    const phone = tag(hero, "img").filter((i) => attr(i, "alt") === alt(PRODUCT_COPY[key][locale]));
    assert.equal(phone.length > 0, own, own ? "phone capture missing" : "phone shown without a capture in this language");
  });
}

test("notetaker hero is centred and shows the three platform pills", () => {
  const doc = loadPage("uz", "en/products/notetaker/index.html");
  const hero = tag(content(doc), "section")[0];
  const text = textOf(hero);
  for (const n of ["Zoom", "Google Meet", "Microsoft Teams"]) assert.ok(text.includes(n), n);
  assert.match(attr(tag(hero, "div").find((d) => (attr(d, "class") ?? "").includes("text-center")), "class"), /text-center/);
});

// /products/ index: one H1, CollectionPage JSON-LD listing all 14 routes, links
// to every route, one heading per group, BreadcrumbList, an alt on every image.
const INDEX_PAGES = [
  { site: "uz", rel: "products/index.html", prefix: "" },
  { site: "uz", rel: "ru/products/index.html", prefix: "/ru" },
  { site: "uz", rel: "en/products/index.html", prefix: "/en" },
  { site: "global", rel: "products/index.html", prefix: "" },
  { site: "global", rel: "ar/products/index.html", prefix: "/ar" },
];
const ROUTES = [
  "/products/meetings/", "/products/webinars/", "/products/live-translation/", "/products/notetaker/", "/products/recorder/",
  "/products/transcribe/", "/products/dictation-keyboard/", "/products/apps/", "/products/apple-watch/", "/products/integrations/",
  "/ai/", "/ai/summaries/", "/ai/tasks/", "/ai/ask/",
];
for (const { site, rel, prefix } of INDEX_PAGES) {
  test(`${site}/${rel}: products index structure`, () => {
    const doc = loadPage(site, rel);
    assert.equal(tag(doc, "h1").length, 1, "expected exactly one <h1>");
    const title = textOf(tag(doc, "title")[0]).replace(/\s*\|\s*Dicta$/, "");
    assert.ok(title.length <= 60, `title ${title.length}`);
    const desc = attr(findAll(doc, (e) => e.tagName === "meta" && attr(e, "name") === "description")[0], "content");
    assert.ok(desc.length >= 50 && desc.length <= 155, `description ${desc.length}`);
    const col = ofType(doc, "CollectionPage");
    assert.equal(col.length, 1, "expected one CollectionPage");
    assert.equal(col[0].mainEntity.numberOfItems, 14);
    assert.equal(ofType(doc, "BreadcrumbList").length, 1);
    const hrefs = new Set(tag(content(doc), "a").map((a) => attr(a, "href")));
    for (const r of ROUTES) assert.ok(hrefs.has(`${prefix}${r}`), `missing link ${prefix}${r}`);
    assert.equal(tag(content(doc), "h2").length, 5, "four product groups and the guide");
    // 400 words in uz, ru and en; Arabic needs about a fifth fewer, so 300.
    const n = ownText(doc).split(/\s+/).filter(Boolean).length;
    assert.ok(n >= (rel.startsWith("ar/") ? 300 : 400), `${n} words`);
    for (const img of tag(content(doc), "img")) {
      assert.ok((attr(img, "alt") ?? "").trim().length > 0, "empty alt");
      assert.ok(attr(img, "width") && attr(img, "height"), "image size");
    }
    assert.ok(!ownText(doc).includes("\u2014"), "em dash");
  });
}

test("ai overview links to all three AI pages", () => {
  const doc = loadPage("uz", "en/ai/index.html");
  const hrefs = new Set(tag(content(doc), "a").map((a) => attr(a, "href")));
  for (const r of ["/en/ai/summaries/", "/en/ai/tasks/", "/en/ai/ask/"]) assert.ok(hrefs.has(r), r);
});

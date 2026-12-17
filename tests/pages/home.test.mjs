// Structure checks for the product-led home page. Build first:
//   npm run build:uz && npm run build:global

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { loadPage, findAll, attr, textOf } from "../lib/dom.mjs";
import { extractPage } from "../../scripts/seo/extract.mjs";
import { PRODUCTS, productRoute } from "../../src/lib/products.ts";
import { TESTIMONIALS, CUSTOMER_LOGOS } from "../../src/i18n/pages/home.ts";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const readJson = (p) => JSON.parse(readFileSync(ROOT + p, "utf8"));
const allow = () => readJson("seo-baseline/pre-platform/allow.json");

// prefix = the locale's URL prefix on that site ("" for the site's default).
const PAGES = [
  { site: "uz", rel: "index.html", prefix: "" },
  { site: "uz", rel: "ru/index.html", prefix: "/ru" },
  { site: "uz", rel: "en/index.html", prefix: "/en" },
  { site: "global", rel: "index.html", prefix: "" },
  { site: "global", rel: "ar/index.html", prefix: "/ar" },
  { site: "global", rel: "ru/index.html", prefix: "/ru" },
];

const baselines = { uz: readJson("seo-baseline/pre-platform/uz.json").pages, global: readJson("seo-baseline/pre-platform/global.json").pages };
const raw = (site, rel) => readFileSync(`${ROOT}dist-${site}/${rel}`, "utf8");
const byTag = (doc, tag) => findAll(doc, (e) => e.tagName === tag);
const withAttr = (node, name) => findAll(node, (e) => attr(e, name) !== undefined);

// One rail card per product, AI sub-pages excluded (they live under Dicta AI).
const CARD_ROUTES = PRODUCTS.filter((p) => !p.key.startsWith("ai/")).map((p) => productRoute(p.key));

test("the rail has 11 product cards", () => {
  assert.equal(CARD_ROUTES.length, 11);
});

for (const { site, rel, prefix } of PAGES) {
  const label = `${site}/${rel}`;

  test(`${label}: exactly one H1`, () => {
    assert.equal(byTag(loadPage(site, rel), "h1").length, 1);
  });

  test(`${label}: the product rail links to every card route`, () => {
    const doc = loadPage(site, rel);
    const rails = withAttr(doc, "data-product-rail");
    assert.equal(rails.length, 1, "expected one [data-product-rail]");
    const hrefs = new Set(byTag(rails[0], "a").map((a) => attr(a, "href")));
    for (const route of CARD_ROUTES) assert.ok(hrefs.has(`${prefix}${route}`), `rail has no link to ${prefix}${route}`);
    assert.equal(withAttr(rails[0], "data-rail-card").length, CARD_ROUTES.length, "one card per product");
  });

  test(`${label}: rail arrows are real buttons with labels`, () => {
    const doc = loadPage(site, rel);
    const arrows = withAttr(doc, "data-rail-dir");
    assert.equal(arrows.length, 2);
    for (const b of arrows) {
      assert.equal(b.tagName, "button");
      assert.ok(attr(b, "aria-label"), "arrow button needs an aria-label");
    }
  });

  test(`${label}: no <form> on the home page`, () => {
    assert.equal(byTag(loadPage(site, rel), "form").length, 0);
  });

  test(`${label}: no pricing table and no stats sentence`, () => {
    const doc = loadPage(site, rel);
    assert.equal(withAttr(doc, "data-analytics-plan").length, 0, "pricing plan buttons still rendered");
    assert.equal(withAttr(doc, "data-stats").length, 0, "stats block still rendered");
  });

  test(`${label}: testimonials render only when there is data`, () => {
    const found = withAttr(loadPage(site, rel), "data-testimonials").length;
    assert.equal(found, TESTIMONIALS.length === 0 ? 0 : 1);
  });

  test(`${label}: customer logos come from the data file`, () => {
    const doc = loadPage(site, rel);
    const strips = withAttr(doc, "data-logo-strip");
    assert.equal(strips.length, 1);
    const alts = byTag(strips[0], "img").map((i) => attr(i, "alt"));
    assert.deepEqual(alts, CUSTOMER_LOGOS.map((l) => l.name));
  });

  test(`${label}: the LCP image is preloaded and is the first rail image`, () => {
    const doc = loadPage(site, rel);
    const [head] = byTag(doc, "head");
    const pre = byTag(head, "link").filter((l) => attr(l, "rel") === "preload" && attr(l, "as") === "image");
    assert.equal(pre.length, 1, 'expected one <link rel="preload" as="image">');
    const [rail] = withAttr(doc, "data-product-rail");
    const first = byTag(rail, "img")[0];
    assert.ok(first, "rail has no <img>");
    assert.equal(attr(first, "src"), attr(pre[0], "href"), "preload must name the first rail image");
    assert.equal(attr(first, "loading"), "eager");
  });

  test(`${label}: platform tabs are ARIA tabs with panels`, () => {
    const doc = loadPage(site, rel);
    const lists = findAll(doc, (e) => attr(e, "role") === "tablist");
    assert.equal(lists.length, 1);
    const tabs = findAll(lists[0], (e) => attr(e, "role") === "tab");
    assert.equal(tabs.length, 4);
    for (const tab of tabs) {
      assert.equal(tab.tagName, "button");
      const panel = findAll(doc, (e) => attr(e, "id") === attr(tab, "aria-controls"));
      assert.equal(panel.length, 1, `no panel for ${attr(tab, "aria-controls")}`);
      assert.equal(attr(panel[0], "role"), "tabpanel");
    }
    assert.deepEqual(tabs.map((t) => attr(t, "aria-selected")), ["true", "false", "false", "false"]);
  });

  test(`${label}: no removed stock photos`, () => {
    const removed = new Set(allow().removedAlts.filter((a) => a !== "Premier"));
    const doc = loadPage(site, rel);
    const collapse = (t) => (t ?? "").replace(/\s+/g, " ").trim();
    const bad = findAll(doc, (e) => e.tagName === "img" && removed.has(collapse(attr(e, "alt"))));
    assert.deepEqual(bad.map((e) => attr(e, "alt")), [], "stock-photo <img> still rendered");
  });

  test(`${label}: nothing hidden in the static render`, () => {
    const count = (arr) => arr.reduce((m, t) => m.set(t, (m.get(t) ?? 0) + 1), new Map());
    const base = count(baselines[site][rel].hiddenText);
    const now = count(extractPage(raw(site, rel), rel).hiddenText);
    const added = [];
    for (const [t, n] of now) if (n > (base.get(t) ?? 0)) added.push(`${t} (x${n - (base.get(t) ?? 0)})`);
    assert.deepEqual(added, [], "newly hidden text (copy must not be hidden)");
  });

  // Analytics hooks keep their event names (and the hero and closing locations).
  test(`${label}: hero CTAs keep their analytics attributes`, () => {
    const doc = loadPage(site, rel);
    const start = findAll(doc, (e) => e.tagName === "a" && attr(e, "data-analytics-event") === "signup_start_click" && attr(e, "data-analytics-location") === "hero");
    assert.equal(start.length, 1, "hero Start free link");
    const sales = findAll(doc, (e) => e.tagName === "a" && attr(e, "data-analytics-event") === "cta_clicked" && attr(e, "data-analytics-location") === "hero" && attr(e, "data-analytics-item") === "contact_sales");
    assert.equal(sales.length, 1, "hero Contact sales link");
    assert.equal(attr(sales[0], "href"), `${prefix}/contact-sales/`);
  });

  test(`${label}: FAQ questions report faq_opened`, () => {
    const doc = loadPage(site, rel);
    const qs = findAll(doc, (e) => e.tagName === "summary" && attr(e, "data-analytics-event") === "faq_opened");
    assert.ok(qs.length >= 5 && qs.length <= 6, `expected 5-6 FAQ questions, got ${qs.length}`);
    for (const q of qs) assert.ok(attr(q, "data-analytics-question"));
  });

  test(`${label}: FAQ links to all questions with nav_clicked faq_all`, () => {
    const doc = loadPage(site, rel);
    const all = findAll(doc, (e) => e.tagName === "a" && attr(e, "data-analytics-event") === "nav_clicked" && attr(e, "data-analytics-item") === "faq_all");
    assert.equal(all.length, 1);
    assert.equal(attr(all[0], "href"), `${prefix}/help/`);
  });

  test(`${label}: the logo strip is a first-party analytics block`, () => {
    const [strip] = withAttr(loadPage(site, rel), "data-logo-strip");
    assert.equal(attr(strip, "data-fp-block"), "logos");
  });

  test(`${label}: solution links in the tabs keep cta_clicked`, () => {
    const doc = loadPage(site, rel);
    const links = findAll(doc, (e) => e.tagName === "a" && attr(e, "data-analytics-event") === "cta_clicked" && /^audience_/.test(attr(e, "data-analytics-location") ?? ""));
    assert.equal(links.length, 4);
  });

  test(`${label}: closing task link`, () => {
    const doc = loadPage(site, rel);
    const [main] = byTag(doc, "main");
    assert.ok(main, "no <main>");
    const nested = (s) => { for (let p = s.parentNode; p && p !== main; p = p.parentNode) if (p.tagName === "section") return true; return false; };
    const tops = findAll(main, (e) => e.tagName === "section" && !nested(e));
    const last = tops[tops.length - 1];
    assert.ok(last, "no top-level <section> in <main>");
    const links = findAll(last, (e) => e.tagName === "a" && attr(e, "data-analytics-event") === "signup_start_click" && attr(e, "data-analytics-location") === "closing");
    assert.ok(links.length >= 1, 'last top-level <section> in <main> must contain <a data-analytics-event="signup_start_click" data-analytics-location="closing">');
  });

  test(`${label}: language section matches the site`, () => {
    const doc = loadPage(site, rel);
    const [sec] = withAttr(doc, "data-languages");
    assert.ok(sec, "no [data-languages] section");
    const codes = withAttr(sec, "data-lang-code").map((e) => textOf(e));
    assert.deepEqual(codes, site === "uz" ? ["UZ", "RU", "EN"] : ["EN", "AR", "RU"]);
  });
}

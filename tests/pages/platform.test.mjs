// Structure checks for pricing, help, compare, what's new, developers, download
// and the legal pages. Build first:
//   npm run build:uz && npm run build:global

import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { loadPage, findAll, attr, textOf } from "../lib/dom.mjs";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const catalog = JSON.parse(readFileSync(ROOT + "seo-fixtures/catalog.json", "utf8"));
const baseline = {
  uz: JSON.parse(readFileSync(ROOT + "seo-baseline/pre-platform/uz.json", "utf8")).pages,
  global: JSON.parse(readFileSync(ROOT + "seo-baseline/pre-platform/global.json", "utf8")).pages,
};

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
const NBSP = " ";
const group = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);

// Every page this task adds or restyles, on the sites that ship it.
const PAGES = [
  { site: "uz", rel: "pricing/index.html", faq: [6, 6] },
  { site: "uz", rel: "en/pricing/index.html", faq: [6, 6] },
  { site: "global", rel: "pricing/index.html", faq: [6, 6] },
  { site: "global", rel: "ar/pricing/index.html", faq: [6, 6] },
  { site: "uz", rel: "help/index.html", faq: [5, 40] },
  { site: "uz", rel: "ru/help/index.html", faq: [5, 40] },
  { site: "global", rel: "ar/help/index.html", faq: [5, 40] },
  { site: "uz", rel: "compare/index.html", faq: [5, 6] },
  { site: "uz", rel: "compare/zoom/index.html", faq: [5, 6] },
  { site: "uz", rel: "ru/compare/aisha-ai/index.html", faq: [5, 6] },
  { site: "global", rel: "ar/compare/zoom/index.html", faq: [5, 6] },
  { site: "global", rel: "compare/aisha-ai/index.html", faq: [5, 6] },
  { site: "uz", rel: "whats-new/index.html", faq: [5, 6] },
  { site: "global", rel: "ar/whats-new/index.html", faq: [5, 6] },
  { site: "uz", rel: "developers/index.html" },
  { site: "uz", rel: "download/index.html" },
  { site: "global", rel: "ar/download/index.html" },
  { site: "uz", rel: "privacy/index.html" },
  { site: "uz", rel: "terms/index.html" },
  { site: "uz", rel: "offer/index.html" },
  { site: "uz", rel: "delete-account/index.html" },
  { site: "global", rel: "privacy/index.html" },
];

for (const { site, rel, faq } of PAGES) {
  const label = `${site}/${rel}`;
  test(`${label}: one H1, title and description in range, BreadcrumbList`, () => {
    const doc = loadPage(site, rel);
    assert.equal(tag(doc, "h1").length, 1, "expected exactly one <h1>");
    const title = textOf(tag(doc, "title")[0]);
    assert.ok(title.replace(/\s*[|—]\s*Dicta$/, "").length <= 60, `title too long: ${title}`);
    const desc = attr(findAll(doc, (e) => e.tagName === "meta" && attr(e, "name") === "description")[0], "content");
    assert.ok(desc.length >= 50 && desc.length <= 155, `description ${desc.length} chars`);
    const crumbs = ofType(doc, "BreadcrumbList");
    assert.equal(crumbs.length, 1, "expected one BreadcrumbList");
    assert.ok(crumbs[0].itemListElement.length >= 2);
    const canonicals = findAll(doc, (e) => e.tagName === "link" && attr(e, "rel") === "canonical").length;
    if (rel.endsWith("delete-account/index.html")) {
      // Reachable for the app stores, but not a page to rank: noindex, follow
      // and so no canonical (SEO audit R-THIN).
      const robots = findAll(doc, (e) => e.tagName === "meta" && attr(e, "name") === "robots")[0];
      assert.equal(robots && attr(robots, "content"), "noindex, follow");
      assert.equal(canonicals, 0);
    } else assert.equal(canonicals, 1);
    // Legal documents keep their long-standing wording; every other page is UI copy.
    if (!/(privacy|terms|offer|delete-account)\/index\.html$/.test(rel)) {
      assert.ok(!textOf(content(doc)).includes("\u2014"), "page copy has an em dash");
    }
  });

  if (faq) {
    test(`${label}: FAQPage JSON-LD with ${faq[0]}-${faq[1]} questions`, () => {
      const f = ofType(loadPage(site, rel), "FAQPage");
      assert.equal(f.length, 1, "expected one FAQPage");
      const n = f[0].mainEntity.length;
      assert.ok(n >= faq[0] && n <= faq[1], `${n} questions`);
    });
  }
}

// Pricing: every catalog plan's price, in the site's currency, in the HTML.
for (const { site, rel, cur } of [
  { site: "uz", rel: "pricing/index.html", cur: "UZS" },
  { site: "uz", rel: "ru/pricing/index.html", cur: "UZS" },
  { site: "global", rel: "pricing/index.html", cur: "USD" },
  { site: "global", rel: "ar/pricing/index.html", cur: "USD" },
]) {
  test(`${site}/${rel}: shows each catalog plan price in ${cur}`, () => {
    const doc = loadPage(site, rel);
    const text = textOf(doc).replaceAll(NBSP, " ");
    for (const plan of catalog.plans) {
      const want =
        cur === "USD"
          ? plan.prices.USD === 0
            ? "$0"
            : `$${(plan.prices.USD / 100).toFixed(2)}`
          : plan.prices.UZS === 0
            ? "0"
            : group(plan.prices.UZS / 100).replaceAll(NBSP, " ");
      assert.ok(text.includes(want), `${plan.id}: "${want}" not on the page`);
      assert.ok(text.includes(plan.name), `plan name ${plan.name} missing`);
    }
    const other = cur === "USD" ? "UZS" : "USD";
    const prices = findAll(doc, (e) => attr(e, "data-price") !== undefined);
    assert.ok(prices.length >= catalog.plans.length, "price elements missing");
    for (const p of prices) assert.ok(attr(p, `data-${other.toLowerCase()}`) !== undefined, "toggle value missing");
    // 4 plan cards + minute packs
    assert.equal(findAll(doc, (e) => attr(e, "data-analytics-event") === "pricing_plan_selected").length, catalog.plans.length);
    for (const pack of catalog.packs) assert.ok(text.includes(String(pack.minutes)), `pack ${pack.minutes} missing`);
    // the currency switch has both currencies
    assert.equal(findAll(doc, (e) => attr(e, "data-cur-btn") !== undefined).length, 2);
  });

  test(`${site}/${rel}: comparison table has a caption and only catalog rows`, () => {
    const doc = loadPage(site, rel);
    const tables = tag(doc, "table");
    assert.equal(tables.length, 1);
    assert.equal(tag(tables[0], "caption").length, 1);
    const heads = tag(tag(tables[0], "thead")[0], "th").map(textOf);
    for (const plan of catalog.plans) assert.ok(heads.includes(plan.name), `column ${plan.name}`);
  });
}

test("pricing: premium feature marks follow the catalog", () => {
  const doc = loadPage("uz", "en/pricing/index.html");
  const rows = tag(tag(doc, "table")[0], "tr").filter((r) => textOf(tag(r, "th")[0] ?? r) === "Ask AI");
  assert.equal(rows.length, 1);
  const cells = tag(rows[0], "td").map(textOf);
  // Free has a small Ask AI trial, so it reads "Trial" instead of "Not included".
  assert.deepEqual(
    cells.map((c) => c.includes("Not included")),
    catalog.plans.map((p) => p.id !== "free" && !p.features.includes("ask_ai")),
  );
  const free = catalog.plans.findIndex((p) => p.id === "free");
  assert.ok(cells[free].includes("Trial"), cells[free]);
});

// Help
test("faq routes are gone, help exists in every locale", () => {
  for (const [site, rels] of [
    ["uz", ["help", "ru/help", "en/help"]],
    ["global", ["help", "ar/help", "ru/help"]],
  ]) {
    for (const r of rels) assert.ok(existsSync(`${ROOT}dist-${site}/${r}/index.html`), `${site}/${r}`);
  }
  assert.ok(!existsSync(`${ROOT}dist-uz/faq/index.html`), "dist-uz/faq/ must not be built");
  assert.ok(!existsSync(`${ROOT}dist-global/faq/index.html`), "dist-global/faq/ must not be built");
});

test("help: four groups, every question is a <details>", () => {
  const doc = loadPage("uz", "en/help/index.html");
  const h2 = tag(doc, "h2").map(textOf);
  for (const g of ["Account and apps", "Plans and billing", "Recording and AI", "Privacy and your data"]) {
    assert.ok(h2.includes(g), `group ${g}`);
  }
  const details = tag(content(doc), "details").length;
  assert.equal(details, ofType(doc, "FAQPage")[0].mainEntity.length);
});

// Compare
test("pricing and help FAQs emit faq_opened with a question key", () => {
  for (const rel of ["en/pricing/index.html", "en/help/index.html"]) {
    const doc = loadPage("uz", rel);
    const qs = findAll(doc, (e) => attr(e, "data-analytics-event") === "faq_opened");
    assert.ok(qs.length >= 6, `${rel}: ${qs.length}`);
    for (const q of qs) assert.ok(attr(q, "data-analytics-question"));
  }
});

test("compare/zoom: a <table> with a <caption> and Dicta and Zoom columns", () => {
  const doc = loadPage("uz", "en/compare/zoom/index.html");
  const tables = tag(doc, "table");
  assert.equal(tables.length, 1);
  assert.equal(tag(tables[0], "caption").length, 1);
  assert.ok(textOf(tag(tables[0], "caption")[0]).length > 20);
  const heads = tag(tag(tables[0], "thead")[0], "th").map(textOf);
  assert.deepEqual(heads.slice(1), ["Dicta", "Zoom"]);
  assert.ok(tag(tag(tables[0], "tbody")[0], "tr").length >= 8);
});

test("compare/aisha-ai: a <table> with a <caption> on both sites", () => {
  for (const [site, rel] of [
    ["uz", "compare/aisha-ai/index.html"],
    ["global", "compare/aisha-ai/index.html"],
  ]) {
    const doc = loadPage(site, rel);
    const t = tag(doc, "table");
    assert.equal(t.length, 1);
    assert.equal(tag(t[0], "caption").length, 1);
  }
});

test("compare: the index links both comparisons", () => {
  const doc = loadPage("uz", "en/compare/index.html");
  const hrefs = tag(doc, "a").map((a) => attr(a, "href"));
  assert.ok(hrefs.includes("/en/compare/zoom/"));
  assert.ok(hrefs.includes("/en/compare/aisha-ai/"));
});

// What's new
test("whats-new: releases are newest first, each with a date", () => {
  const doc = loadPage("uz", "en/whats-new/index.html");
  const times = tag(doc, "time").map((t) => attr(t, "datetime"));
  assert.ok(times.length >= 1);
  assert.deepEqual([...times].sort().reverse(), times, "not newest first");
  const text = textOf(doc);
  assert.ok(text.includes("1.4.8"));
  assert.ok(!text.includes("1.4.9"), "only confirmed releases are listed");
  assert.ok(!/\b(\d{1,3}\.){3}\d{1,3}\b/.test(text.replace(/1\.4\.\d/g, "")), "no IP-like strings");
});

// Legal pages keep their baseline H1.
for (const rel of ["privacy", "terms", "offer", "delete-account"]) {
  for (const prefix of ["", "ru/", "en/"]) {
    test(`uz/${prefix}${rel}: H1 matches the baseline`, () => {
      const file = `${prefix}${rel}/index.html`;
      const base = baseline.uz[file].headings.find((h) => h.level === 1);
      const h1 = tag(loadPage("uz", file), "h1");
      assert.equal(h1.length, 1);
      assert.equal(textOf(h1[0]), base.text);
    });
  }
}

test("404 exists and is still noindex", () => {
  const doc = loadPage("uz", "404.html");
  const robots = findAll(doc, (e) => e.tagName === "meta" && attr(e, "name") === "robots")[0];
  assert.ok(robots && attr(robots, "content").includes("noindex"));
});

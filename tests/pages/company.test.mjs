// Structure checks for the solutions, enterprise, security and about pages.
// Build first:
//   npm run build:uz && npm run build:global

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { loadPage, findAll, attr, textOf } from "../lib/dom.mjs";
import { USE_CASE_SLUGS } from "../../src/i18n/pages/use-cases.ts";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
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
const hrefs = (node) => tag(node, "a").map((a) => attr(a, "href"));
const words = (text) => text.split(/\s+/).filter(Boolean).length;
// Page copy without the blog cards (their titles are blog content).
const ownText = (doc) => {
  const root = content(doc);
  const skip = new Set(findAll(root, (e) => attr(e, "data-fp-block") === "related_reading"));
  const walk = (n) => (skip.has(n) ? "" : n.value !== undefined ? n.value : (n.childNodes ?? []).map(walk).join(" "));
  return walk(root);
};

// Solutions: every slug in every locale of both sites.
const SOLUTION_PAGES = [
  ...["", "ru/", "en/"].flatMap((p) => USE_CASE_SLUGS.map((s) => ({ site: "uz", rel: `${p}solutions/${s}/index.html`, faq: [5, 6] }))),
  ...["", "ar/", "ru/"].flatMap((p) => USE_CASE_SLUGS.map((s) => ({ site: "global", rel: `${p}solutions/${s}/index.html`, faq: [5, 6] }))),
  ...["solutions", "ru/solutions", "en/solutions"].map((r) => ({ site: "uz", rel: `${r}/index.html`, words: 400 })),
  ...["solutions", "ar/solutions", "ru/solutions"].map((r) => ({ site: "global", rel: `${r}/index.html`, words: 400 })),
];
// Enterprise, security, about: every locale of both sites.
const COMPANY = ["enterprise", "security", "about"].flatMap((n) => [
  ...["", "ru/", "en/"].map((p) => ({ site: "uz", rel: `${p}${n}/index.html`, name: n, faq: [5, 6], words: 400 })),
  ...["", "ar/", "ru/"].map((p) => ({ site: "global", rel: `${p}${n}/index.html`, name: n, faq: [5, 6], words: 400 })),
]);

for (const { site, rel, faq, words: min = 0 } of [...SOLUTION_PAGES, ...COMPANY]) {
  const label = `${site}/${rel}`;
  test(`${label}: one H1, title and description in range, BreadcrumbList, no em dash`, () => {
    const doc = loadPage(site, rel);
    assert.equal(tag(doc, "h1").length, 1, "expected exactly one <h1>");
    const title = textOf(tag(doc, "title")[0]);
    assert.ok(title.replace(/\s*[|—]\s*Dicta$/, "").length <= 60, `title too long: ${title}`);
    const desc = attr(findAll(doc, (e) => e.tagName === "meta" && attr(e, "name") === "description")[0], "content");
    assert.ok(desc.length >= 50 && desc.length <= 155, `description ${desc.length} chars`);
    assert.equal(ofType(doc, "BreadcrumbList").length, 1);
    assert.ok(!ownText(doc).includes("—"), "page copy has an em dash");
    const links = hrefs(content(doc));
    assert.ok(links.every((h) => !h || !h.includes("/use-cases")), "links still point at /use-cases");
  });
  if (faq) {
    test(`${label}: FAQPage with ${faq[0]}-${faq[1]} questions`, () => {
      const f = ofType(loadPage(site, rel), "FAQPage");
      assert.equal(f.length, 1);
      assert.ok(f[0].mainEntity.length >= faq[0] && f[0].mainEntity.length <= faq[1], `${f[0].mainEntity.length} questions`);
    });
  }
  if (min || faq) {
    test(`${label}: at least 400 words of page copy (300 in Arabic)`, () => {
      const n = words(ownText(loadPage(site, rel)));
      // 400 words in uz, ru and en; Arabic needs about a fifth fewer words for the
      // same copy, so it gets 300.
      const need = rel.startsWith("ar/") ? 300 : 400;
      assert.ok(n >= need, `${n} words`);
    });
  }
}

test("solutions/sales-calls keeps the baseline H1 in every locale", () => {
  for (const [site, prefixes] of [["uz", ["", "ru/", "en/"]], ["global", ["en/", "ar/", "ru/"]]]) {
    for (const p of prefixes) {
      const base = baseline[site][`${p}use-cases/sales-calls/index.html`];
      if (!base) continue; // the baseline only covers the original locales of each site
      const h1 = base.headings.find((h) => h.level === 1).text;
      const got = textOf(tag(loadPage(site, `${p}solutions/sales-calls/index.html`), "h1")[0]);
      assert.equal(got, h1, `${site}/${p}`);
    }
  }
});

test("every solution keeps its baseline H1", () => {
  for (const slug of USE_CASE_SLUGS) {
    for (const p of ["", "ru/", "en/"]) {
      const base = baseline.uz[`${p}use-cases/${slug}/index.html`];
      const h1 = base.headings.find((h) => h.level === 1).text;
      assert.equal(textOf(tag(loadPage("uz", `${p}solutions/${slug}/index.html`), "h1")[0]), h1, `${p}${slug}`);
    }
  }
});

test("the old use-cases routes are not built", async () => {
  const { existsSync } = await import("node:fs");
  for (const site of ["uz", "global"]) {
    assert.ok(!existsSync(`${ROOT}dist-${site}/use-cases/index.html`), `${site}/use-cases/`);
    assert.ok(!existsSync(`${ROOT}dist-${site}/use-cases/sales-calls/index.html`), `${site}/use-cases/sales-calls/`);
  }
});

test("solutions index links all eight solutions", () => {
  const got = new Set(hrefs(content(loadPage("uz", "en/solutions/index.html"))));
  for (const s of USE_CASE_SLUGS) assert.ok(got.has(`/en/solutions/${s}/`), s);
});

for (const [name, site, rel] of [
  ["enterprise", "uz", "en/enterprise/index.html"],
  ["security", "uz", "en/security/index.html"],
  ["enterprise", "global", "ar/enterprise/index.html"],
  ["security", "global", "ar/security/index.html"],
]) {
  test(`${site}/${rel}: breadcrumb nav and a link to /contact-sales/`, () => {
    const doc = loadPage(site, rel);
    const p = rel.startsWith("ar/") ? "/ar" : "/en";
    assert.equal(findAll(doc, (e) => e.tagName === "nav" && attr(e, "aria-label") && tag(e, "ol").length > 0).length >= 1, true, "breadcrumb nav");
    assert.ok(hrefs(content(doc)).includes(`${p}/contact-sales/`), "link to contact sales");
    assert.ok(hrefs(content(doc)).includes(`${p}/security/`) || name === "security", "enterprise links security");
  });
}

test("security: a roles table with a caption, and no claims left out on purpose", () => {
  const doc = loadPage("uz", "en/security/index.html");
  const t = tag(content(doc), "table");
  assert.equal(t.length, 1);
  assert.equal(tag(t[0], "caption").length, 1);
  const text = textOf(content(doc));
  for (const banned of [/\bSSO\b/i, /single sign-on/i, /on-prem/i, /ISO ?27001/i, /SOC ?2/i, /GDPR/i, /at rest/i, /Cloudflare/i, /\bR2\b/, /DigitalOcean/i, /LiveKit/i]) {
    assert.ok(!banned.test(text), `security page mentions ${banned}`);
  }
});

test("IT Park residency appears on dicta.uz only", () => {
  for (const rel of ["en/security/index.html", "en/enterprise/index.html", "en/about/index.html"]) {
    assert.ok(textOf(content(loadPage("uz", rel))).includes("IT Park"), `uz/${rel}`);
    assert.ok(!textOf(content(loadPage("global", rel.replace("en/", "")))).includes("IT Park"), `global/${rel}`);
  }
});

// No sentence of 8+ words may appear on more than one of these pages in a
// locale (global constraint). Sentences are taken per text node, normalized
// (NFKC, lowercase, punctuation stripped), blog cards excluded.
const norm = (s) => s.normalize("NFKC").toLowerCase().replace(/[\p{P}\p{S}]+/gu, " ").replace(/\s+/g, " ").trim();
const sentencesOf = (doc) => {
  const root = content(doc);
  const skip = new Set(findAll(root, (e) => attr(e, "data-fp-block") === "related_reading"));
  const out = [];
  const walk = (n) => {
    if (skip.has(n)) return;
    if (n.value !== undefined) {
      for (const s of n.value.split(/(?<=[.!?؟])\s+/)) {
        const k = norm(s);
        if (k.split(" ").filter(Boolean).length >= 8) out.push(k);
      }
      return;
    }
    (n.childNodes ?? []).forEach(walk);
  };
  walk(root);
  return out;
};
for (const [site, prefix] of [["uz", ""], ["uz", "ru/"], ["uz", "en/"], ["global", ""], ["global", "ar/"], ["global", "ru/"]]) {
  test(`${site}/${prefix || "(default)"}: no 8+ word sentence repeats across solutions, enterprise, security and about`, () => {
    const rels = [...USE_CASE_SLUGS.map((s) => `solutions/${s}`), "solutions", "enterprise", "security", "about"];
    const seen = new Map();
    for (const r of rels) {
      for (const s of new Set(sentencesOf(loadPage(site, `${prefix}${r}/index.html`)))) {
        if (!seen.has(s)) seen.set(s, []);
        seen.get(s).push(r);
      }
    }
    const dup = [...seen].filter(([, p]) => p.length > 1).map(([s, p]) => `${p.join(", ")}: ${s.slice(0, 70)}`);
    assert.deepEqual(dup, []);
  });
}

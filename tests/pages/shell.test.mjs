// Structure checks for the site shell: header with mega menus, mobile menu
// dialog and footer. Build first:
//   npm run build:uz && npm run build:global

import { test } from "node:test";
import assert from "node:assert/strict";
import { loadPage, findAll, attr } from "../lib/dom.mjs";
import { PRODUCTS } from "../../src/lib/products.ts";
import { USE_CASE_SLUGS } from "../../src/i18n/pages/use-cases.ts";

const PAGES = [
  { site: "uz", rel: "index.html", prefix: "", app: "https://meet.dicta.uz" },
  { site: "uz", rel: "en/pricing/index.html", prefix: "/en", app: "https://meet.dicta.uz" },
  { site: "global", rel: "ar/index.html", prefix: "/ar", app: "https://meet.dicta.live" },
];

const byTag = (node, tag) => findAll(node, (e) => e.tagName === tag);
const hrefs = (node) => new Set(byTag(node, "a").map((a) => attr(a, "href")).filter(Boolean));
const has = (name) => (e) => attr(e, name) !== undefined;
const classTokens = (node) =>
  [node, ...findAll(node, () => true)].flatMap((e) => (attr(e, "class") ?? "").split(/\s+/).filter(Boolean));
// Physical left/right utilities break the Arabic mirror; the shell uses
// logical ones (ms-/me-/ps-/pe-/start-/end-).
const PHYSICAL = /^(?:[a-z0-9[\]-]+:)*-?(?:ml|mr|pl|pr|left|right|rounded-[lr]|rounded-[tb][lr]|border-[lr]|text-left|text-right)(?:-|$)/;

for (const { site, rel, prefix, app } of PAGES) {
  const label = `${site}/${rel}`;
  const doc = () => loadPage(site, rel);
  const header = (d) => {
    const all = byTag(d, "header");
    assert.equal(all.length, 1, "expected exactly one <header>");
    return all[0];
  };
  const dialog = (d) => {
    const all = findAll(d, (e) => e.tagName === "dialog" && attr(e, "data-menu") !== undefined);
    assert.equal(all.length, 1, "expected exactly one mobile menu <dialog data-menu>");
    return all[0];
  };
  const footer = (d) => {
    const all = byTag(d, "footer");
    assert.equal(all.length, 1, "expected exactly one <footer>");
    return all[0];
  };
  const productHrefs = PRODUCTS.map((p) => `${prefix}${p.route}`);
  const solutionHrefs = USE_CASE_SLUGS.map((s) => `${prefix}/solutions/${s}/`);

  test(`${label}: header links every product`, () => {
    const got = hrefs(header(doc()));
    for (const h of productHrefs) assert.ok(got.has(h), `header has no link to ${h}`);
  });

  test(`${label}: mobile dialog links every product`, () => {
    const got = hrefs(dialog(doc()));
    for (const h of productHrefs) assert.ok(got.has(h), `mobile menu has no link to ${h}`);
  });

  test(`${label}: header and dialog link every solution`, () => {
    const d = doc();
    for (const node of [header(d), dialog(d)]) {
      const got = hrefs(node);
      for (const h of solutionHrefs) assert.ok(got.has(h), `no link to ${h}`);
      assert.ok(got.has(`${prefix}/enterprise/`), "no link to /enterprise/");
    }
  });

  test(`${label}: menus are <details> disclosures (work without JS)`, () => {
    const h = header(doc());
    const menus = findAll(h, has("data-mega"));
    assert.equal(menus.length, 4, "expected 4 menus: Products, AI, Solutions, Resources");
    for (const m of menus) {
      assert.equal(m.tagName, "details", "a menu must be a <details>");
      assert.equal(byTag(m, "summary").length, 1, "a menu needs one <summary>");
    }
  });

  test(`${label}: no rec pill, no visit clock`, () => {
    const d = doc();
    assert.equal(findAll(d, has("data-rec-pill")).length, 0, "[data-rec-pill] must be gone");
    assert.equal(findAll(d, has("data-rec-clock")).length, 0, "visit clock must be gone");
    const [body] = byTag(d, "body");
    assert.equal(attr(body, "data-visit-topic"), undefined, "<body data-visit-topic> must be gone");
  });

  test(`${label}: header has contact sales, sign in and sign up`, () => {
    const h = header(doc());
    const links = byTag(h, "a");
    assert.ok(links.some((a) => attr(a, "href") === `${prefix}/contact-sales/`), "no /contact-sales/ link");
    const signup = links.find((a) => attr(a, "href") === `${app}/sign-up`);
    assert.ok(signup, `no ${app}/sign-up link`);
    assert.equal(attr(signup, "data-analytics-event"), "signup_start_click", "sign-up keeps its analytics event");
    const signin = links.find((a) => attr(a, "href") === `${app}/sign-in`);
    assert.ok(signin, `no ${app}/sign-in link`);
    assert.equal(attr(signin, "data-analytics-event"), "login_click", "sign-in keeps its analytics event");
  });

  test(`${label}: theme toggle lives in the footer, not the header`, () => {
    const d = doc();
    assert.equal(findAll(header(d), has("data-theme-toggle")).length, 0, "header must not hold the theme toggle");
    assert.ok(findAll(footer(d), has("data-theme-toggle")).length >= 1, "footer must hold the theme toggle");
  });

  test(`${label}: footer has no empty social links`, () => {
    const f = footer(doc());
    for (const h of hrefs(f)) {
      assert.ok(!/instagram\.com|facebook\.com|youtube\.com/.test(h), `unexpected social link ${h}`);
    }
    assert.equal(findAll(f, has("data-social-links")).length, 0, "social row must not render when every URL is empty");
  });

  test(`${label}: footer keeps the Norlas pill and lists products`, () => {
    const f = footer(doc());
    const got = hrefs(f);
    assert.ok(got.has("https://norlas.com"), "Norlas pill link must stay");
    for (const h of productHrefs) assert.ok(got.has(h), `footer has no link to ${h}`);
    assert.ok(got.has(`${prefix}/contact-sales/`), "footer has no /contact-sales/ link");
  });

  test(`${label}: shell uses logical (RTL-safe) spacing and position`, () => {
    const d = doc();
    for (const node of [header(d), dialog(d), footer(d)]) {
      const bad = classTokens(node).filter((c) => PHYSICAL.test(c));
      assert.deepEqual([...new Set(bad)], [], `physical left/right classes in <${node.tagName}>`);
    }
  });

  test(`${label}: exactly one <h1>`, () => {
    assert.equal(byTag(doc(), "h1").length, 1);
  });
}

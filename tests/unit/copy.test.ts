import { test } from "node:test";
import assert from "node:assert/strict";
import { SHOT_NAMES } from "../../src/lib/shot-names.ts";
import { PRODUCT_COPY } from "../../src/i18n/pages/products/index.ts";
import type { ProductPageCopy } from "../../src/i18n/pages/products/types.ts";

const LOCALES = ["uz", "ru", "en", "ar"] as const;

function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === "object") Object.values(v).forEach((x) => strings(x, out));
  return out;
}

/** Visible copy only: no meta fields, no shot ids, no CTA tokens. */
function visibleStrings(c: ProductPageCopy): string[] {
  const out = [c.h1, c.sub];
  const prose = (v: unknown) => strings(v).filter((x) => /\s/.test(x.trim()));
  for (const s of c.sections) {
    if (s.kind === "featureRow") out.push(s.title, s.body, ...(s.points ?? []));
    else if (s.kind === "steps") out.push(s.title, ...s.steps.flatMap((x) => [x.t, x.d]));
    else if (s.kind === "benefits") out.push(s.title, ...s.items.flatMap((x) => [x.t, x.d]));
  }
  out.push(...prose(c.signature));
  for (const f of c.faq) out.push(f.q, f.a);
  return out;
}

export function sentences(text: string): string[] {
  return text.split(/(?<=[.!?؟])\s+/).map((s) => s.trim()).filter(Boolean);
}

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

const norm = (s: string) =>
  s.normalize("NFKC").toLowerCase().replace(/[\p{P}\p{S}]+/gu, " ").replace(/\s+/g, " ").trim();

/** Returns the list of rule violations for one page/locale; empty when clean. */
export function checkPageCopy(key: string, locale: string, c: ProductPageCopy): string[] {
  const errs: string[] = [];
  const at = `${key}/${locale}`;
  if (c.metaTitle.length > 60) errs.push(`${at}: metaTitle ${c.metaTitle.length} > 60`);
  if (c.metaDesc.length > 155) errs.push(`${at}: metaDesc ${c.metaDesc.length} > 155`);
  if (c.faq.length < 5 || c.faq.length > 6) errs.push(`${at}: faq has ${c.faq.length}, need 5-6`);
  if (strings(c).some((s) => s.includes("—"))) errs.push(`${at}: contains an em dash`);
  if (locale === "en") {
    const n = visibleStrings(c).reduce((a, s) => a + words(s), 0);
    if (n < 400) errs.push(`${at}: ${n} visible words, need 400+`);
  }
  const shots: string[] = c.heroShot ? [c.heroShot] : [];
  for (const s of c.sections) if (s.kind === "featureRow") shots.push(s.shot);
  for (const s of shots) if (!(SHOT_NAMES as readonly string[]).includes(s)) errs.push(`${at}: unknown shot "${s}"`);
  return errs;
}

/** Sentences of 8+ words that occur on more than one page of a locale. */
export function duplicateSentences(pages: Record<string, ProductPageCopy>): string[] {
  const seen = new Map<string, string>();
  const errs: string[] = [];
  for (const [key, c] of Object.entries(pages)) {
    const mine = new Set<string>();
    for (const text of [...visibleStrings(c), c.metaTitle, c.metaDesc]) {
      for (const raw of sentences(text)) {
        const s = norm(raw);
        if (words(s) < 8 || mine.has(s)) continue;
        mine.add(s);
        const prev = seen.get(s);
        if (prev && prev !== key) errs.push(`"${raw}" on ${prev} and ${key}`);
        else seen.set(s, key);
      }
    }
  }
  return errs;
}

const long = (n: number) => Array.from({ length: n }, (_, i) => `word${i}`).join(" ") + ".";

function fixture(over: Partial<ProductPageCopy> = {}): ProductPageCopy {
  return {
    name: "X", menuLine: "x", card: "x",
    metaTitle: "Title", metaDesc: "Description",
    h1: "Heading", sub: long(450),
    heroShot: "room", heroShotAlt: "alt",
    heroCta: { label: "Go", href: "app" },
    sections: [], signature: {},
    faq: Array.from({ length: 5 }, (_, i) => ({ q: `q${i}`, a: `a${i}` })),
    solutions: [],
    ...over,
  };
}

test("clean fixture passes", () => {
  assert.deepEqual(checkPageCopy("meetings", "en", fixture()), []);
});

test("metaTitle over 60 fails", () => {
  assert.match(checkPageCopy("p", "en", fixture({ metaTitle: "x".repeat(61) })).join(), /metaTitle/);
});

test("metaDesc over 155 fails", () => {
  assert.match(checkPageCopy("p", "en", fixture({ metaDesc: "x".repeat(156) })).join(), /metaDesc/);
});

test("faq outside 5-6 fails", () => {
  const four = fixture().faq.slice(0, 4);
  assert.match(checkPageCopy("p", "en", fixture({ faq: four })).join(), /faq/);
  const seven = [...fixture().faq, { q: "a", a: "b" }, { q: "c", a: "d" }];
  assert.match(checkPageCopy("p", "en", fixture({ faq: seven })).join(), /faq/);
});

test("em dash fails anywhere", () => {
  const c = fixture({ signature: { deep: [{ x: "a — b" }] } });
  assert.match(checkPageCopy("p", "en", c).join(), /em dash/);
});

test("under 400 visible words fails for en only", () => {
  assert.match(checkPageCopy("p", "en", fixture({ sub: "short." })).join(), /400/);
  assert.deepEqual(checkPageCopy("p", "ru", fixture({ sub: "short." })), []);
});

test("unknown shot fails", () => {
  const c = fixture({ heroShot: "nope" as never });
  assert.match(checkPageCopy("p", "en", c).join(), /unknown shot/);
});

test("repeated 8+ word sentence across pages fails; short ones do not", () => {
  const s = "This sentence has well over eight words in it.";
  const a = fixture({ sub: s });
  const b = fixture({ sub: `Other. ${s}` });
  assert.equal(duplicateSentences({ a, b }).length, 1);
  const c = fixture({ sub: "Short one here." });
  assert.equal(duplicateSentences({ a: c, b: c }).length, 0);
});

test("duplicates detected after normalization (case, punctuation, spacing)", () => {
  const a = fixture({ sub: "This sentence has well over eight words in it." });
  const b = fixture({ sub: "THIS sentence  has well over eight words, in it!" });
  assert.equal(duplicateSentences({ a, b }).length, 1);
});

test("duplicates detected in ru and ar, including the Arabic question mark", () => {
  const ru = "Запись встречи сохраняется автоматически в вашем аккаунте после завершения звонка.";
  const ar = "هل يتم حفظ تسجيل الاجتماع تلقائيا بعد انتهاء المكالمة؟";
  assert.equal(duplicateSentences({ a: fixture({ sub: ru }), b: fixture({ sub: ru.toUpperCase() }) }).length, 1);
  assert.equal(duplicateSentences({ a: fixture({ sub: `${ar} آخر.` }), b: fixture({ sub: `نص مختلف. ${ar}` }) }).length, 1);
});

test("duplicates in metaDesc across pages are detected", () => {
  const d = "One shared meta description sentence with plenty of words.";
  assert.equal(duplicateSentences({ a: fixture({ sub: "A.", metaDesc: d }), b: fixture({ sub: "B.", metaDesc: d }) }).length, 1);
});

test("alt text and non-prose signature values do not count toward 400 words", () => {
  const c = fixture({
    sub: "short.",
    heroShotAlt: long(500),
    sections: [{ kind: "featureRow", title: "t", body: "b", shot: "room", shotAlt: long(500) }],
    signature: { id: "room", href: "app", list: ["nope"] },
  });
  assert.match(checkPageCopy("p", "en", c).join(), /400/);
  assert.match(checkPageCopy("p", "en", fixture({ heroShotAlt: "a \u2014 b" })).join(), /em dash/);
});

for (const [key, mod] of Object.entries(PRODUCT_COPY)) {
  for (const locale of LOCALES) {
    test(`copy rules: ${key}/${locale}`, () => {
      assert.deepEqual(checkPageCopy(key, locale, mod![locale]), []);
    });
  }
}

for (const locale of LOCALES) {
  test(`no repeated long sentences across pages: ${locale}`, () => {
    const pages = Object.fromEntries(Object.entries(PRODUCT_COPY).map(([k, m]) => [k, m![locale]]));
    assert.deepEqual(duplicateSentences(pages), []);
  });
}

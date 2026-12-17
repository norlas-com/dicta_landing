import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PRODUCTS, productRoute, redirectLines } from "../../src/lib/products.ts";

const ALL = ["", "/ru", "/en", "/ar"];

test("PRODUCTS has 14 unique entries", () => {
  assert.equal(PRODUCTS.length, 14);
  assert.equal(new Set(PRODUCTS.map((p) => p.key)).size, 14);
  assert.equal(new Set(PRODUCTS.map((p) => p.route)).size, 14);
});

test("every related key exists", () => {
  const keys = new Set<string>(PRODUCTS.map((p) => p.key));
  for (const p of PRODUCTS) {
    assert.ok(p.related.length >= 2 && p.related.length <= 3, p.key);
    for (const r of p.related) assert.ok(keys.has(r), `${p.key} -> ${r}`);
  }
});

test("productRoute", () => {
  assert.equal(productRoute("notetaker"), "/products/notetaker/");
  assert.equal(productRoute("ai/ask"), "/ai/ask/");
  assert.equal(productRoute("ai"), "/ai/");
});

test("redirectLines content", () => {
  const lines = redirectLines(["", "/ru"]);
  assert.ok(lines.includes("/features/upload /products/transcribe/ 301"));
  assert.ok(lines.includes("/ru/use-cases/sales-calls/ /ru/solutions/sales-calls/ 301"));
  assert.ok(lines.includes("/faq /help/ 301"));
});

test("public/_redirects contains the generated block and stays under the rule limit", () => {
  const text = readFileSync(new URL("../../public/_redirects", import.meta.url), "utf8");
  const present = new Set(text.split("\n"));
  for (const l of redirectLines(ALL)) assert.ok(present.has(l), l);
  const rules = text.split("\n").filter((l) => l.trim() && !l.startsWith("#"));
  assert.ok(rules.length <= 2000, String(rules.length));
});

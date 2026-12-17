import { test } from "node:test";
import assert from "node:assert/strict";
import { productForPost } from "../../src/lib/blog-product.ts";

const post = (topic: string, tags: string[], product?: any) => ({ data: { topic, tags, product } });

test("a post tagged zoom points to the notetaker", () => {
  assert.equal(productForPost(post("guides", ["zoom", "online meetings"])), "notetaker");
});

test("topic education falls back to the recorder", () => {
  assert.equal(productForPost(post("education", ["students", "lectures"])), "recorder");
});

test("an explicit product wins over tags and topic", () => {
  assert.equal(productForPost(post("education", ["zoom"], "ai/ask")), "ai/ask");
});

test("localized tags match", () => {
  assert.equal(productForPost(post("guides", ["вебинар", "руководство"])), "webinars");
  assert.equal(productForPost(post("guides", ["mcp", "ai-yordamchi"])), "integrations");
});

test("unknown tags use the topic default", () => {
  assert.equal(productForPost(post("guides", ["misc"])), "meetings");
  assert.equal(productForPost(post("comparisons", [])), "notetaker");
});

test("en, ru and uz twins of the meetings/agenda post map to the same product", () => {
  const en = productForPost(post("guides", ["meetings", "agenda", "guide"]));
  assert.equal(en, "meetings");
  assert.equal(productForPost(post("guides", ["совещания", "повестка", "руководство"])), en);
  assert.equal(productForPost(post("guides", ["majlis", "kun-tartibi", "qoʻllanma"])), en);
});

test("meet does not match meetings", () => {
  assert.equal(productForPost(post("education", ["meetings"])), "meetings");
});

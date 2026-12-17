// Structure checks for the template pages. Build first:
//   npm run build:uz && npm run build:global

import { test } from "node:test";
import assert from "node:assert/strict";
import { loadPage, findAll, attr } from "../lib/dom.mjs";

const POSTS = [{ site: "uz", rel: "blog/vebinar-nima/index.html" }];

const has = (name) => (e) => attr(e, name) !== undefined;

for (const { site, rel } of POSTS) {
  test(`${site}/${rel}: post rail`, () => {
    const doc = loadPage(site, rel);
    assert.ok(findAll(doc, has("data-post-rail")).length >= 1, "blog post must render [data-post-rail]");
  });
}

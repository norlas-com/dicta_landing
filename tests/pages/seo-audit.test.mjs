// The technical SEO audit (scripts/seo/audit.mjs) over both builds: every
// "fail" finding is a broken rule of the SEO playbook. "review" findings
// (spelling, near-duplicate copy, content judgement) are printed, not failed.
// Build first:
//   npm run build:uz && npm run build:global

import { test } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { runAudit } from "../../scripts/seo/audit.mjs";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const result = runAudit(["dist-uz", "dist-global"], { root: ROOT });

const byRule = new Map();
for (const f of result.findings) (byRule.get(f.rule) ?? byRule.set(f.rule, []).get(f.rule)).push(f);

for (const rule of Object.keys(result.rules)) {
  test(`seo audit: ${rule} has no failing findings`, () => {
    const fails = (byRule.get(rule) ?? []).filter((f) => f.severity === "fail");
    const sample = fails.slice(0, 15).map((f) => `${f.site}/${f.file}: ${f.value}${f.detail ? ` (${f.detail})` : ""}`);
    assert.deepEqual(sample, [], `${fails.length} failing finding(s) for ${rule}: ${result.rules[rule]}`);
  });
}

test("seo audit: runs in under 30 s", () => {
  assert.ok(result.ms < 30_000, `audit took ${result.ms} ms`);
});

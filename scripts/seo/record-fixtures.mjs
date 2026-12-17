// node scripts/seo/record-fixtures.mjs
//
// Fetch the live stats, billing catalog and desktop app version once and save the response bodies
// to seo-fixtures/, so snapshot builds (LANDING_FIXTURES=seo-fixtures) bake the
// same numbers every time. Only re-run this when re-taking the SEO baseline.

import { spawnSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

// The URLs live in the .ts modules; Node 22 can only import them with type
// stripping on, so re-run this script with the flag when it is off.
if (!process.features.typescript) {
  const r = spawnSync(process.execPath, ["--experimental-strip-types", "--no-warnings", fileURLToPath(import.meta.url)], {
    stdio: "inherit",
  });
  process.exit(r.status ?? 1);
}

const { STATS_URL } = await import("../../src/lib/stats.ts");
const { CATALOG_URL } = await import("../../src/lib/catalog.ts");

const root = fileURLToPath(new URL("../../", import.meta.url));
const outDir = `${root}seo-fixtures`;
await mkdir(outDir, { recursive: true });

for (const [name, url] of [
  ["stats", STATS_URL],
  ["catalog", CATALOG_URL],
]) {
  // Same request as the lib modules make.
  const res = await fetch(url, { headers: { accept: "application/json" } });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  const body = await res.json();
  await writeFile(`${outDir}/${name}.json`, JSON.stringify(body, null, 2) + "\n");
  console.log(`seo-fixtures/${name}.json <- ${url}`);
}

// The desktop app version the download links name (src/lib/desktop.ts reads the
// same two electron-updater feeds).
// utils.ts imports extensionless modules Node cannot load, so read the constant.
const { readFile } = await import("node:fs/promises");
const DOWNLOADS_BASE = (await readFile(`${root}src/i18n/utils.ts`, "utf8")).match(/DOWNLOADS_BASE = "([^"]+)"/)[1];
const feed = async (file) => {
  const res = await fetch(`${DOWNLOADS_BASE}/${file}`);
  if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
  return (await res.text()).match(/^version:\s*(\S+)/m)?.[1] ?? null;
};
const desktop = { mac: await feed("latest-mac.yml"), win: await feed("latest.yml") };
await writeFile(`${outDir}/desktop.json`, JSON.stringify(desktop, null, 2) + "\n");
console.log(`seo-fixtures/desktop.json <- ${DOWNLOADS_BASE}`);

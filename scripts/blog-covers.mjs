// node scripts/blog-covers.mjs
//
// Prepares blog cover images in public/blog/covers/ (run after adding one):
//   - an AVIF twin of every .webp cover, which the pages serve first through
//     <picture> (WebP stays the fallback);
//   - the .jpg share twins (og:image) recompressed when over 100 KB, at the
//     same size, so link previews load fast.
// Uses sharp, which Astro already installs.
import { readdirSync, statSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const DIR = new URL("../public/blog/covers/", import.meta.url).pathname;
const MAX_JPG = 100 * 1024;

for (const f of readdirSync(DIR).sort()) {
  const file = join(DIR, f);
  if (f.endsWith(".webp")) {
    const avif = file.replace(/\.webp$/, ".avif");
    if (existsSync(avif) && statSync(avif).mtimeMs >= statSync(file).mtimeMs) continue;
    await sharp(file).avif({ quality: 55, effort: 6 }).toFile(avif);
    console.log(`${f} -> ${Math.round(statSync(avif).size / 1024)} KB avif (webp ${Math.round(statSync(file).size / 1024)} KB)`);
  } else if (f.endsWith(".jpg") && statSync(file).size > MAX_JPG) {
    // The highest quality that fits, never below 60.
    let buf;
    for (let q = 82; q >= 60; q -= 4) {
      buf = await sharp(file).jpeg({ quality: q, mozjpeg: true }).toBuffer();
      if (buf.length <= MAX_JPG) break;
    }
    if (buf.length < statSync(file).size) {
      writeFileSync(file, buf);
      console.log(`${f} -> ${Math.round(buf.length / 1024)} KB jpg`);
    }
  }
}

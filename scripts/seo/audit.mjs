#!/usr/bin/env node
// Technical SEO audit of the built sites against a fixed rule set (R-* ids).
//
//   node scripts/seo/audit.mjs dist-uz dist-global [--json out.json] [--quiet]
//
// Walks every built HTML page (redirect stubs are skipped), plus robots.txt,
// sitemap.xml, llms.txt, _headers and _redirects, and reports findings per
// rule. A finding is "fail" (mechanically wrong, must be fixed) or "review"
// (a heuristic hit a human should judge: spelling, near-duplicate copy,
// content quality). The exit code is 1 when any "fail" is found.
//
// Build first: npm run build:uz && npm run build:global

import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parse } from "parse5";
import { SITES } from "../../site.config.mjs";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));

// ---------------------------------------------------------------------------
// Rule catalogue

export const RULES = {
  "R-CRAWL-ROBOTS": "robots.txt: no blocking Disallow, AI crawler groups with Allow: /, absolute Sitemap line",
  "R-CANONICAL": "one absolute, self-referencing canonical in <head> on every indexable page",
  "R-HEAD": "title/description/robots/canonical/hreflang/og/JSON-LD all inside <head>, one of each",
  "R-HREFLANG": "hreflang alternates exist, resolve, are reciprocal and include self + x-default",
  "R-SITEMAP": "sitemap.xml lists exactly the indexable pages, with real per-page lastmod",
  "R-CASE": "internal URL paths are lowercase",
  "R-SLASH": "internal links name the final URL (trailing slash, no redirect hop, no 404)",
  "R-DUP": "no near-identical main content between indexable pages (incl. cross-domain ru/en)",
  "R-404": "404 page: noindex, links to home/products/pricing/help/contact sales, no external links",
  "R-CACHE": "_headers: sane Cache-Control for HTML, immutable for /_astro/*",
  "R-THIN": "utility pages are noindex,follow and out of the sitemap (decided per page)",
  "R-SCHEMA-URLS": "JSON-LD URLs absolute https on own host (or known external) and resolve; no undefined/null",
  "R-SCHEMA-TEXT": "JSON-LD strings carry no markup, angle brackets or line breaks",
  "R-SCHEMA-FAQ": "FAQPage non-empty and matches the visible Q&A",
  "R-SCHEMA-OFFER": "SoftwareApplication offers correct; no itemCondition / invented ratings",
  "R-SCHEMA-ORG": "one Organization (name, url, real raster logo, description, real sameAs) + WebSite on home",
  "R-SCHEMA-CRUMBS": "visible breadcrumb has a matching BreadcrumbList",
  "R-SCHEMA-DATES": "BlogPosting dates match the visible dates; dateModified only for real updates",
  "R-TITLE": "unique title per site+locale, <= 60 chars incl. suffix, brand once, cased 'Dicta'",
  "R-DESC": "unique description, 70-155 chars, no emoji, no shared boilerplate",
  "R-H1": "exactly one H1, unique per site+locale, <= 70 chars, keyword-bearing",
  "R-SPELL": "no misspellings / doubled words in UI strings (en checked, others flagged for native read)",
  "R-BRAND": "brand spelled 'Dicta' (not DICTA/dicta, not doubled); product names match nav",
  "R-LINK-HOME": "homepage links to every product, AI, solution page + pricing, contact sales, security, blog",
  "R-ANCHOR": "no generic internal anchor text (Learn more, Batafsil, Подробнее, المزيد ...)",
  "R-IMGLINK": "image-only links carry an alt / label naming the destination",
  "R-LLMS": "llms.txt lists every product/AI/solution/key page with canonical URL + one-line description",
  "R-CITE": "citation-ready facts: 'At a glance' <dl>/<table> on product+AI pages, facts block on home, FAQPage on help",
  "R-LCP": "LCP image eager + fetchpriority=high + preloaded with matching srcset/sizes, AVIF, <= 120 KB",
  "R-IMG-SIZE": "no image over 100 KB at the size served at 1x",
  "R-IMG-DIMS": "every <img> has width and height (or aspect-ratio)",
  "R-IMG-ALT": "every <img> has alt; content images descriptive, decorative empty",
  "R-HEADERS": "_headers: HSTS, nosniff, XFO, Referrer-Policy, Permissions-Policy, CSP-Report-Only with analytics hosts",
  "R-NOOPENER": "target=_blank links carry rel=noopener (and noreferrer)",
};

// ---------------------------------------------------------------------------
// Constants

const AI_BOTS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

/** Generic anchor texts (normalised: lowercase, letters/spaces only, apostrophes unified). */
const GENERIC_ANCHORS = new Set([
  // en
  "learn more", "read more", "more", "here", "click here", "see more", "find out more", "more info",
  "more information", "details", "more details", "continue", "continue reading", "go", "link", "this",
  "read", "view more", "show more", "view", "open", "see details", "learn", "discover more", "explore",
  // ru
  "подробнее", "узнать подробнее", "узнать больше", "читать далее", "читать дальше", "далее", "здесь", "тут",
  "ещё", "еще", "больше", "читать", "перейти", "смотреть", "смотреть ещё", "показать ещё", "показать еще",
  "подробно", "детали", "по ссылке", "нажмите здесь",
  // uz (latin, apostrophes unified to ')
  "batafsil", "batafsil ma'lumot", "ko'proq", "ko'proq ma'lumot", "ko'proq bilish", "ko'proq o'qish",
  "davomini o'qish", "o'qish", "bu yerda", "shu yerda", "bu yerga", "shu yerga", "ko'rish", "yana",
  "batafsil o'qish", "batafsil ko'rish", "havola", "o'tish",
  // ar
  "المزيد", "اعرف المزيد", "اقرأ المزيد", "هنا", "انقر هنا", "اضغط هنا", "التفاصيل", "المزيد من التفاصيل",
  "عرض المزيد", "تعرف على المزيد", "اكتشف المزيد", "قراءة المزيد", "تفاصيل", "اقرأ",
]);
/** Borderline listing anchors: flagged for review, not failed. */
const SOFT_GENERIC_ANCHORS = new Set([
  "see all", "view all", "all", "show all", "barchasi", "hammasi", "hammasini ko'rish", "barchasini ko'rish",
  "все", "смотреть все", "показать все", "الكل", "عرض الكل",
]);

const GENERIC_ALTS = new Set([
  "image", "img", "photo", "picture", "screenshot", "logo", "icon", "rasm", "surat", "skrinshot",
  "изображение", "картинка", "фото", "скриншот", "صورة", "لقطة شاشة", "untitled", "banner",
]);

const BREADCRUMB_LABELS = new Set(["breadcrumb", "sahifa yoʻli", "sahifa yo'li", "навигационная цепочка", "مسار التنقل"]);

/** Hosts a JSON-LD URL may name besides the page's own. */
const KNOWN_EXTERNAL_HOSTS = [
  /(^|\.)schema\.org$/,
  /^apps\.apple\.com$/,
  /^play\.google\.com$/,
  /^meet\.dicta\.(uz|live)$/,
  /^api\.dicta\.(uz|live)$/,
];

/** Hosts the CSP report-only policy must allow (analytics actually loaded). */
const ANALYTICS_HOSTS = [
  "www.googletagmanager.com",
  "www.google-analytics.com",
  "mc.yandex.ru",
  "connect.facebook.net",
  "www.facebook.com",
  "cdn.eu.amplitude.com",
  "api.dicta.uz",
];

/** Products that need a paid plan (src/lib/products.ts paidOnly). */
const PAID_ONLY_ROUTES = new Set(["products/webinars", "products/live-translation", "products/integrations", "ai/ask"]);

const UTILITY_PATTERNS = [
  { re: /^delete-account\/$/, why: "account-deletion instructions (store policy page, not a ranking target)" },
  { re: /^(thanks|thank-you|success)\/$/, why: "thank-you page" },
  { re: /^app\/$/, why: "app redirect page" },
  // Decided and documented: the public offer is a legal instrument people look
  // up by name (like privacy and terms), so it stays indexable.
  { re: /^offer\/$/, why: "legal public offer", indexable: "public offer: a legal document people search for by name" },
];

// English words the system dictionary lacks but that are correct product copy.
const EN_WHITELIST = new Set(
  `app apps online offline webinar webinars email emails transcript transcripts transcription transcriptions transcribe
  transcribes transcribed transcribing diarization notetaker notetakers signup login logins chatbot smartphone smartphones
  desktop workspace workspaces website websites dashboard dashboards integrations integration api apis ios android macos
  windows homepage timestamp timestamps timeline upload uploads uploaded uploading download downloads downloaded
  downloading recap recaps followup followups roadmap faq faqs blog blogs uzbek uzbekistan hisobot trello jira clickup
  asana zoom teams telegram whatsapp gmail livekit realtime screenshot screenshots wifi offline multilingual
  subtitles subtitle pdf docx csv json url urls https html css javascript seo gdpr sso saml oauth admin admins
  onboarding offboarding unsubscribe username usernames passcode passcodes checkbox toggle toggles autoscroll
  autoplay keyboard keyboards dictation microphone mic mics headset headsets earbuds bluetooth iphone ipad watchos
  plugin plugins ai llm llms gpt gemini openai anthropic transcriber summarizer summarize summarized summarizes
  summarizing summarization prioritize prioritized customize customized personalize personalized optimize optimized
  analytics analytic cybersecurity encrypt encrypted encryption decrypt hosting hosted subprocessors subprocessor
  uzs usd eur ceo cto hr crm erp kpi kpis b2b saas startup startups fintech edtech govtech lifecycle
  livestream livestreams livestreaming whiteboard breakout recordings recorder recorders cofounder metadata
  ipados tvos visionos qr app's dicta dicta's meetup meetups webcam webcams wav mp3 mp4 m4a ogg webm aac flac
  voicemail voicemails chatgpt otter fireflies tldv aisha evernote copy.ai premier norlas uz ru en ar
  pricing per seat seats multiplatform multi signups laptop laptops paid checklist checklists info held attendee
  attendees boardroom internet rollout demo demos larger roundtable voiceprint voiceprints earlier keyword keywords
  workflow workflows standalone database databases botless okay catalog anonymized debugging coordinates shortcuts
  hang google takeaways majeure qwertyuiop asdfghjkl zxcvbnm`.split(/\s+/),
);

// ---------------------------------------------------------------------------
// Small DOM helpers (parse5 tree)

const isEl = (n) => typeof n?.tagName === "string";
const attr = (el, name) => el.attrs?.find((a) => a.name === name)?.value;
const SKIP_TEXT = new Set(["script", "style", "template", "noscript"]);
const collapse = (s) => s.replace(/\s+/g, " ").trim();

function textOf(el, skip = () => false) {
  let out = "";
  const walk = (n) => {
    if (n.nodeName === "#text") out += n.value;
    else if (isEl(n) && (SKIP_TEXT.has(n.tagName) || skip(n))) return;
    if (isEl(n) && n.tagName === "br") out += " ";
    for (const c of n.childNodes ?? []) walk(c);
    if (isEl(n) && /^(p|div|li|h[1-6]|dt|dd|td|th|section|article|summary|details|tr)$/.test(n.tagName)) out += " ";
  };
  walk(el);
  return collapse(out);
}

function findAll(node, pred) {
  const out = [];
  const walk = (n) => {
    for (const c of n.childNodes ?? []) {
      if (isEl(c) && pred(c)) out.push(c);
      if (isEl(c) && c.tagName === "template") continue;
      walk(c);
    }
  };
  walk(node);
  return out;
}

function ancestors(el) {
  const out = [];
  for (let p = el.parentNode; p; p = p.parentNode) if (isEl(p)) out.push(p);
  return out;
}

const inHead = (el) => ancestors(el).some((a) => a.tagName === "head");
const isSiteChrome = (el) =>
  el.tagName === "nav" ||
  (el.tagName === "dialog" && attr(el, "data-menu") !== undefined) ||
  (el.tagName === "header" && attr(el, "data-header") !== undefined) ||
  (el.tagName === "footer" && el.parentNode?.tagName === "main");
const inChrome = (el) => [el, ...ancestors(el)].some(isSiteChrome);

/** Normalise text for loose comparisons: apostrophes unified, punctuation dropped, lowercased. */
function norm(s) {
  return collapse(
    String(s)
      .normalize("NFC")
      .replace(/[ʻʼ’‘`´]/g, "'")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}' ]+/gu, " ")
      .replace(/(^| )'+|'+( |$)/g, " "),
  );
}
const anchorNorm = norm;

const len = (s) => [...s].length;

/** The brand as a word start: "Dicta", "Dicta’s", Uzbek "Dictadan", but not "Dictation". */
const BRAND_RE = /(?<!\p{L})Dicta(?!t)/gu;
const brandCount = (s) => (String(s).match(BRAND_RE) ?? []).length;
const stripBrand = (s) => String(s).replace(BRAND_RE, " ");
/** A whole-word "dicta" in any casing other than "Dicta". */
const MISCASED_BRAND_RE = /(?<![\p{L}\p{N}@./_-])(dicta|DICTA|[dD][iI][cC][tT][aA])(?![\p{L}\p{N}_-]|\.(uz|live|ai)\b|\.[a-z]{2,}\/)/gu;

// ---------------------------------------------------------------------------
// Site + file loading

function walkFiles(dir) {
  const out = [];
  const walk = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const full = join(d, e.name);
      if (e.isDirectory()) walk(full);
      else out.push(relative(dir, full).split(sep).join("/"));
    }
  };
  walk(dir);
  return out.sort();
}

function siteFor(dist) {
  const name = basename(resolve(dist));
  const id = name.replace(/^dist-/, "");
  if (SITES[id]) return SITES[id];
  // Fallback: the Sitemap line in robots.txt names the host.
  const robots = readFileSync(join(dist, "robots.txt"), "utf8");
  const host = robots.match(/Sitemap:\s*(https?:\/\/[^/\s]+)/i)?.[1];
  const hit = Object.values(SITES).find((s) => s.url === host);
  if (!hit) throw new Error(`cannot tell which site ${dist} is`);
  return hit;
}

function parseRedirects(text) {
  const rules = text
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"))
    .map((l) => l.split(/\s+/));
  const exact = new Set(rules.filter(([from]) => !from.endsWith("*")).map(([from]) => from));
  const prefixes = rules.filter(([from]) => from.endsWith("*")).map(([from]) => from.slice(0, -1));
  return { rules, isRedirected: (p) => exact.has(p) || prefixes.some((x) => p.startsWith(x)) };
}

function parseHeadersFile(text) {
  /** @type {{path: string, headers: Record<string, string>}[]} */
  const blocks = [];
  let cur = null;
  for (const raw of text.split("\n")) {
    if (!raw.trim() || raw.trim().startsWith("#")) continue;
    if (/^\s/.test(raw)) {
      if (!cur) continue;
      const m = raw.trim().match(/^([^:]+):\s*(.*)$/);
      if (m) cur.headers[m[1].toLowerCase()] = m[2];
    } else {
      cur = { path: raw.trim(), headers: {} };
      blocks.push(cur);
    }
  }
  return blocks;
}

/** Width and height of a PNG/JPEG/WebP/GIF file, or null. */
function imageSize(file) {
  try {
    const b = readFileSync(file);
    if (b.slice(1, 4).toString() === "PNG") return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
    if (b.slice(0, 3).toString() === "GIF") return { w: b.readUInt16LE(6), h: b.readUInt16LE(8) };
    if (b.slice(0, 4).toString() === "RIFF" && b.slice(8, 12).toString() === "WEBP") {
      const kind = b.slice(12, 16).toString();
      if (kind === "VP8X") return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
      if (kind === "VP8L") {
        const bits = b.readUInt32LE(21);
        return { w: 1 + (bits & 0x3fff), h: 1 + ((bits >> 14) & 0x3fff) };
      }
      if (kind === "VP8 ") return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
    }
    if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i < b.length) {
        if (b[i] !== 0xff) return null;
        const marker = b[i + 1];
        const size = b.readUInt16BE(i + 2);
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker))
          return { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5) };
        i += 2 + size;
      }
    }
  } catch {}
  return null;
}

// ---------------------------------------------------------------------------
// Page model

function loadSite(dist) {
  const cfg = siteFor(dist);
  const host = new URL(cfg.url).host;
  const files = walkFiles(dist);
  const fileSet = new Set(files);
  const read = (f) => (fileSet.has(f) ? readFileSync(join(dist, f), "utf8") : null);
  const redirectsText = read("_redirects") ?? "";
  const redirects = parseRedirects(redirectsText);

  /** Path → built file, or null. */
  const fileForPath = (p) => {
    const rel = p.replace(/^\//, "");
    if (/\.[a-z0-9]+$/i.test(rel)) return fileSet.has(rel) ? rel : null;
    const f = `${rel}${rel && !rel.endsWith("/") ? "/" : ""}index.html`;
    return fileSet.has(f) ? f : null;
  };

  const localeOf = (urlPath) => {
    const seg = urlPath.split("/")[1];
    return cfg.locales.includes(seg) && seg !== cfg.defaultLocale ? seg : cfg.defaultLocale;
  };
  const prefixOf = (l) => (l === cfg.defaultLocale ? "" : `/${l}`);
  const barePath = (urlPath) => {
    const l = localeOf(urlPath);
    return l === cfg.defaultLocale ? urlPath : urlPath.slice(l.length + 1) || "/";
  };

  const pages = [];
  for (const file of files.filter((f) => f.endsWith(".html"))) {
    const html = read(file);
    const urlPath = "/" + file.replace(/index\.html$/, "").replace(/\.html$/, "");
    const stub = /<meta[^>]+http-equiv=["']?refresh/i.test(html.slice(0, 2000));
    if (stub) {
      pages.push({ file, urlPath, stub: true, site: cfg.id });
      continue;
    }
    pages.push(buildPage({ html, file, urlPath, cfg, host, locale: localeOf(urlPath), bare: barePath(urlPath) }));
  }
  return { dist, cfg, host, files, fileSet, read, redirects, redirectsText, fileForPath, localeOf, prefixOf, barePath, pages };
}

function buildPage({ html, file, urlPath, cfg, host, locale, bare }) {
  const doc = parse(html);
  const htmlEl = doc.childNodes.find((n) => n.tagName === "html");
  const head = htmlEl.childNodes.find((n) => n.tagName === "head");
  const body = htmlEl.childNodes.find((n) => n.tagName === "body");

  // A non-JS parser (scripting off) treats <noscript> content as markup: an
  // <img> there closes <head>, and every later head tag lands in <body>.
  const headSrc = html.slice(0, html.indexOf("</head>") + 7);
  const noJsDoc = parse(headSrc + "<body></body></html>", { scriptingEnabled: false });
  const noJsHead = noJsDoc.childNodes.find((n) => n.tagName === "html").childNodes.find((n) => n.tagName === "head");
  const noJsBodyTags = findAll(
    noJsDoc.childNodes.find((n) => n.tagName === "html").childNodes.find((n) => n.tagName === "body"),
    (e) => ["link", "meta", "title", "script"].includes(e.tagName),
  );

  const all = (pred) => findAll(doc, pred);
  const titles = all((e) => e.tagName === "title");
  const metaName = (n) => all((e) => e.tagName === "meta" && (attr(e, "name") ?? "").toLowerCase() === n);
  const metaProp = (p) => all((e) => e.tagName === "meta" && attr(e, "property") === p);
  const descs = metaName("description");
  const robots = metaName("robots");
  const canonicals = all((e) => e.tagName === "link" && (attr(e, "rel") ?? "").split(/\s+/).includes("canonical"));
  const alternates = all(
    (e) => e.tagName === "link" && attr(e, "rel") === "alternate" && attr(e, "hreflang") !== undefined,
  );
  const ldScripts = all((e) => e.tagName === "script" && attr(e, "type") === "application/ld+json");
  const ld = [];
  const ldErrors = [];
  for (const s of ldScripts) {
    const raw = textOf(s) || s.childNodes.map((c) => c.value ?? "").join("");
    try {
      const obj = JSON.parse(s.childNodes.map((c) => c.value ?? "").join(""));
      const list = Array.isArray(obj) ? obj : obj["@graph"] ? obj["@graph"] : [obj];
      for (const o of list) ld.push(o);
    } catch (e) {
      ldErrors.push(String(e.message) + " :: " + raw.slice(0, 80));
    }
  }
  const robotsContent = robots.map((r) => (attr(r, "content") ?? "").toLowerCase()).join(",");
  const noindex = /noindex/.test(robotsContent);
  const h1s = all((e) => e.tagName === "h1");
  const main = all((e) => e.tagName === "main")[0] ?? body;
  const mainText = textOf(main, isSiteChrome);
  // The page-language text only: an element marked with another `lang` (a
  // sample line in Uzbek on an English page) or translate="no" (a meeting
  // code, a URL) is not this language's copy and is not spell-checked as it.
  const pageLang = (attr(htmlEl, "lang") ?? "").toLowerCase().split("-")[0];
  const mainOwnText = textOf(
    main,
    (n) => isSiteChrome(n) || attr(n, "translate") === "no" || (attr(n, "lang") !== undefined && attr(n, "lang").toLowerCase().split("-")[0] !== pageLang),
  );
  // Individual text nodes of the main content: doubled-word checks run per
  // node, so a heading followed by a paragraph is not read as "word word".
  const mainTextNodes = [];
  const walkText = (n) => {
    for (const c of n.childNodes ?? []) {
      if (c.nodeName === "#text") {
        const v = collapse(c.value);
        if (v) mainTextNodes.push(v);
      } else if (isEl(c) && !SKIP_TEXT.has(c.tagName) && !isSiteChrome(c)) walkText(c);
    }
  };
  walkText(main);
  const bodyText = textOf(body);
  const anchors = findAll(body, (e) => e.tagName === "a");
  const imgs = findAll(body, (e) => e.tagName === "img").filter((i) => !ancestors(i).some((a) => a.tagName === "noscript"));
  const preloads = all((e) => e.tagName === "link" && attr(e, "rel") === "preload" && attr(e, "as") === "image");
  const breadcrumbNavs = findAll(body, (e) => e.tagName === "nav" && BREADCRUMB_LABELS.has((attr(e, "aria-label") ?? "").toLowerCase()));
  const times = findAll(body, (e) => e.tagName === "time");
  const ids = new Set(findAll(doc, (e) => attr(e, "id") !== undefined).map((e) => attr(e, "id")));

  return {
    file,
    urlPath,
    site: cfg.id,
    locale,
    bare,
    stub: false,
    is404: file === "404.html",
    html,
    doc,
    head,
    body,
    main,
    titles,
    descs,
    robots,
    robotsContent,
    noindex,
    indexable: !noindex && file !== "404.html",
    canonicals,
    alternates,
    ldScripts,
    ld,
    ldErrors,
    og: {
      title: metaProp("og:title"),
      description: metaProp("og:description"),
      url: metaProp("og:url"),
      image: metaProp("og:image"),
      type: metaProp("og:type"),
    },
    noJsHead,
    noJsBodyTags,
    h1s,
    mainText,
    mainOwnText,
    mainTextNodes,
    bodyText,
    anchors,
    imgs,
    preloads,
    breadcrumbNavs,
    times,
    ids,
    title: titles[0] ? textOf(titles[0]) : null,
    description: descs[0] ? attr(descs[0], "content") ?? "" : null,
    expectedUrl: `${cfg.url}${urlPath}`,
    host,
  };
}

// ---------------------------------------------------------------------------
// Audit

export function runAudit(dists, { root = ROOT } = {}) {
  const started = Date.now();
  const findings = [];
  const add = (rule, severity, site, file, value, detail = "") =>
    findings.push({ rule, severity, site, file, value: value == null ? "" : String(value), detail });

  const sites = dists.map((d) => loadSite(resolve(root, d)));
  const enDict = loadDictionary();

  for (const S of sites) auditSite(S, add, enDict);
  auditCrossDomain(sites, add);

  const pagesAudited = sites.reduce((n, s) => n + s.pages.filter((p) => !p.stub).length, 0);
  const stubsSkipped = sites.reduce((n, s) => n + s.pages.filter((p) => p.stub).length, 0);
  return {
    generatedAt: new Date().toISOString(),
    sites: sites.map((s) => ({ id: s.cfg.id, url: s.cfg.url, dist: relative(root, s.dist) || s.dist, pages: s.pages.filter((p) => !p.stub).length, stubs: s.pages.filter((p) => p.stub).map((p) => p.file) })),
    pagesAudited,
    stubsSkipped,
    ms: Date.now() - started,
    rules: RULES,
    findings,
  };
}

function loadDictionary() {
  for (const f of ["/usr/share/dict/words", "/usr/share/dict/web2"]) {
    if (existsSync(f)) return new Set(readFileSync(f, "utf8").split("\n").map((w) => w.trim().toLowerCase()));
  }
  return null;
}

function auditSite(S, add, enDict) {
  const { cfg, host, pages, fileForPath, redirects } = S;
  const site = cfg.id;
  const live = pages.filter((p) => !p.stub);
  const indexable = live.filter((p) => p.indexable);
  const byFile = new Map(live.map((p) => [p.file, p]));

  /** Path of an internal URL (relative or on this host), or null. */
  const internalPath = (href) => {
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return null;
    if (href.startsWith("//")) return null;
    if (href.startsWith("/")) return href.replace(/[?#].*$/, "") || "/";
    try {
      const u = new URL(href);
      if (u.host === host) return u.pathname;
    } catch {}
    return null;
  };

  // ---- robots.txt -------------------------------------------------------
  const robots = S.read("robots.txt");
  if (!robots) add("R-CRAWL-ROBOTS", "fail", site, "robots.txt", "missing");
  else {
    const groups = [];
    let cur = null;
    for (const line of robots.split("\n").map((l) => l.replace(/#.*$/, "").trim())) {
      const m = line.match(/^([A-Za-z-]+):\s*(.*)$/);
      if (!m) continue;
      const [, k, v] = m;
      if (/^user-agent$/i.test(k)) {
        if (!cur || cur.rules.length) groups.push((cur = { agents: [], rules: [] }));
        cur.agents.push(v);
      } else if (/^(allow|disallow)$/i.test(k) && cur) cur.rules.push({ k: k.toLowerCase(), v });
    }
    for (const g of groups)
      for (const r of g.rules)
        if (r.k === "disallow" && r.v) {
          const blocks = ["/", "/_astro/", "/llms.txt", "/og/", "/blog/"].filter((p) => p.startsWith(r.v) || r.v === "/");
          if (blocks.length) add("R-CRAWL-ROBOTS", "fail", site, "robots.txt", `Disallow: ${r.v}`, `blocks ${blocks.join(", ")} for ${g.agents.join(", ")}`);
        }
    const missingBots = AI_BOTS.filter(
      (b) => !groups.some((g) => g.agents.some((a) => a.toLowerCase() === b.toLowerCase()) && g.rules.some((r) => r.k === "allow" && r.v === "/")),
    );
    if (missingBots.length)
      add("R-CRAWL-ROBOTS", "fail", site, "robots.txt", missingBots.join(", "), "no explicit User-agent group with Allow: / for these AI crawlers");
    const sm = robots.match(/^Sitemap:\s*(\S+)/im)?.[1];
    if (sm !== `${cfg.url}/sitemap.xml`) add("R-CRAWL-ROBOTS", "fail", site, "robots.txt", sm ?? "no Sitemap line", `expected ${cfg.url}/sitemap.xml`);
    if (!/llms\.txt/.test(robots)) add("R-CRAWL-ROBOTS", "review", site, "robots.txt", "no /llms.txt pointer", "optional comment pointing at /llms.txt");
  }

  // ---- _headers ----------------------------------------------------------
  const headersText = S.read("_headers");
  const hblocks = headersText ? parseHeadersFile(headersText) : [];
  const star = hblocks.find((b) => b.path === "/*")?.headers ?? {};
  if (!headersText) add("R-HEADERS", "fail", site, "_headers", "missing");
  for (const [h, want] of [
    ["strict-transport-security", /max-age=\d{7,}/],
    ["x-content-type-options", /nosniff/],
    ["x-frame-options", /sameorigin|deny/i],
    ["referrer-policy", /./],
    ["permissions-policy", /./],
  ])
    if (!star[h] || !want.test(star[h])) add("R-HEADERS", "fail", site, "_headers", `/* ${h}`, star[h] ? `bad value: ${star[h]}` : "missing");
  const cspRo = star["content-security-policy-report-only"];
  if (!cspRo) add("R-HEADERS", "fail", site, "_headers", "/* Content-Security-Policy-Report-Only", "missing");
  else {
    const missing = ANALYTICS_HOSTS.filter((h) => !cspRo.includes(h) && !cspRo.includes("*." + h.split(".").slice(-2).join(".")));
    if (missing.length) add("R-HEADERS", "fail", site, "_headers", "CSP-Report-Only lacks " + missing.join(", "));
  }
  // R-CACHE
  const htmlCache = hblocks.find((b) => (b.path === "/*" || b.path === "/*.html" || b.path === "/") && b.headers["cache-control"]);
  if (!htmlCache) add("R-CACHE", "fail", site, "_headers", "no Cache-Control for HTML", "want e.g. public, max-age=300, stale-while-revalidate=3600 (Pages default is max-age=0, must-revalidate)");
  else if (!/max-age=\d+/.test(htmlCache.headers["cache-control"]))
    add("R-CACHE", "fail", site, "_headers", htmlCache.headers["cache-control"], "HTML Cache-Control without max-age");
  const astroCache = hblocks.find((b) => b.path.startsWith("/_astro/"))?.headers["cache-control"];
  if (!astroCache || !/immutable/.test(astroCache) || !/max-age=(3153600\d|[4-9]\d{7,})/.test(astroCache))
    add("R-CACHE", "fail", site, "_headers", astroCache ?? "no /_astro/* rule", "want public, max-age=31536000, immutable");

  // ---- sitemap.xml -------------------------------------------------------
  const sitemap = S.read("sitemap.xml");
  const sitemapLocs = new Set();
  if (!sitemap) add("R-SITEMAP", "fail", site, "sitemap.xml", "missing");
  else {
    const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
      loc: m[1].match(/<loc>([^<]+)<\/loc>/)?.[1],
      lastmod: m[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
      extra: /<changefreq>|<priority>/.test(m[1]),
    }));
    const lastmods = new Map();
    for (const e of entries) {
      sitemapLocs.add(e.loc);
      lastmods.set(e.lastmod, (lastmods.get(e.lastmod) ?? 0) + 1);
      let u;
      try {
        u = new URL(e.loc);
      } catch {
        add("R-SITEMAP", "fail", site, "sitemap.xml", e.loc, "not an absolute URL");
        continue;
      }
      if (u.host !== host) add("R-SITEMAP", "fail", site, "sitemap.xml", e.loc, "foreign host");
      if (/[A-Z]/.test(u.pathname)) add("R-CASE", "fail", site, "sitemap.xml", e.loc, "uppercase in sitemap URL");
      const f = fileForPath(u.pathname);
      const p = f && byFile.get(f);
      if (!f) add("R-SITEMAP", "fail", site, "sitemap.xml", e.loc, "no built page (would 404)");
      else if (!p) add("R-SITEMAP", "fail", site, "sitemap.xml", e.loc, "is a redirect stub");
      else if (p.noindex) add("R-SITEMAP", "fail", site, "sitemap.xml", e.loc, "page is noindex");
      if (redirects.isRedirected(u.pathname)) add("R-SITEMAP", "fail", site, "sitemap.xml", e.loc, "path is a _redirects source");
      if (!u.pathname.endsWith("/") && !/\.[a-z0-9]+$/i.test(u.pathname)) add("R-SITEMAP", "fail", site, "sitemap.xml", e.loc, "unslashed URL (redirect hop)");
      if (!e.lastmod) add("R-SITEMAP", "fail", site, "sitemap.xml", e.loc, "no lastmod");
      if (e.extra) add("R-SITEMAP", "review", site, "sitemap.xml", e.loc, "changefreq/priority not needed");
    }
    const [topDate, topCount] = [...lastmods.entries()].sort((a, b) => b[1] - a[1])[0] ?? [null, 0];
    if (entries.length && topCount === entries.length) add("R-SITEMAP", "fail", site, "sitemap.xml", topDate, "every URL carries the same lastmod");
    else if (entries.length && topCount / entries.length > 0.5)
      add("R-SITEMAP", "review", site, "sitemap.xml", `${topCount}/${entries.length} URLs share lastmod ${topDate}`, "non-blog pages fall back to the newest commit date of src/ + public/; per-page content dates would be more honest");
    for (const p of indexable) if (!sitemapLocs.has(p.expectedUrl)) add("R-SITEMAP", "fail", site, p.file, p.expectedUrl, "indexable page missing from sitemap");
  }

  // ---- llms.txt ----------------------------------------------------------
  const llms = S.read("llms.txt");
  if (!llms) add("R-LLMS", "fail", site, "llms.txt", "missing");
  else {
    if (!/^# .+/m.test(llms)) add("R-LLMS", "fail", site, "llms.txt", "no H1 title");
    if (!/^> .{40,}/m.test(llms)) add("R-LLMS", "fail", site, "llms.txt", "no blockquote summary");
    const links = [...llms.matchAll(/^- \[([^\]]+)\]\(([^)]+)\)(.*)$/gm)].map((m) => ({ name: m[1], url: m[2], rest: m[3] }));
    const listed = new Set();
    for (const l of links) {
      let u;
      try {
        u = new URL(l.url);
      } catch {
        add("R-LLMS", "fail", site, "llms.txt", l.url, "relative URL");
        continue;
      }
      if (u.host === cfg.appHost) continue; // sign-in / sign-up on the app: fine to list
      if (u.host !== host) {
        add("R-LLMS", "fail", site, "llms.txt", l.url, "foreign host");
        continue;
      }
      const f = fileForPath(u.pathname);
      const p = f && byFile.get(f);
      if (!f) add("R-LLMS", "fail", site, "llms.txt", l.url, "does not resolve to a built file");
      else if (f.endsWith(".html") && !p) add("R-LLMS", "fail", site, "llms.txt", l.url, "redirect stub");
      else if (p?.noindex) add("R-LLMS", "review", site, "llms.txt", l.url, "links a noindex page");
      if (!u.pathname.endsWith("/") && !/\.[a-z0-9]+$/i.test(u.pathname)) add("R-LLMS", "fail", site, "llms.txt", l.url, "not the canonical (slashed) URL");
      if (!/^:\s*\S.{8,}/.test(l.rest.trim()) && !/^\(/.test(l.name)) add("R-LLMS", "fail", site, "llms.txt", `${l.name} ${l.url}`, "no one-line description");
      listed.add(S.barePath(u.pathname));
    }
    const key = indexable
      .map((p) => p.bare)
      .filter((b) => /^\/(products|ai|solutions)\/([^/]+\/)?$/.test(b) || /^\/(pricing|contact-sales|security|about|download|blog|help|enterprise)\/$/.test(b));
    for (const b of [...new Set(key)]) if (!listed.has(b)) add("R-LLMS", "fail", site, "llms.txt", b, "key page not listed");
  }

  // ---- per-page checks ---------------------------------------------------
  const groups = new Map(); // locale → { titles, descs, h1s }
  const g = (l) => groups.get(l) ?? groups.set(l, { titles: new Map(), descs: new Map(), h1s: new Map(), sentences: new Map() }).get(l);
  const seenImg = new Map(); // file → {size, pages:Set}
  const lcpByTemplate = new Map();

  for (const p of live) {
    const F = p.file;
    // R-HEAD ----------------------------------------------------------------
    const headCheck = [
      ["title", p.titles],
      ["meta description", p.descs],
      ["meta robots", p.robots],
      ["canonical", p.canonicals],
      ["hreflang", p.alternates],
      ["og:*", Object.values(p.og).flat()],
      ["JSON-LD", p.ldScripts],
    ];
    for (const [name, els] of headCheck) {
      const outside = els.filter((e) => !inHead(e));
      if (outside.length) add("R-HEAD", "fail", site, F, name, `${outside.length} outside <head>`);
    }
    if (p.titles.length !== 1) add("R-HEAD", "fail", site, F, `${p.titles.length} <title>`);
    if (p.descs.length !== 1) add("R-HEAD", "fail", site, F, `${p.descs.length} meta description`);
    if (p.robots.length > 1) add("R-HEAD", "fail", site, F, `${p.robots.length} meta robots`);
    if (p.canonicals.length > 1) add("R-HEAD", "fail", site, F, `${p.canonicals.length} canonical`);
    for (const [k, els] of Object.entries(p.og))
      if (p.indexable && els.length !== 1) add("R-HEAD", "fail", site, F, `og:${k} x${els.length}`);
    if (p.noJsBodyTags.length) {
      const kinds = [...new Set(p.noJsBodyTags.map((e) => attr(e, "rel") === "alternate" ? "hreflang" : attr(e, "property") ?? attr(e, "name") ?? attr(e, "rel") ?? (attr(e, "type") === "application/ld+json" ? "JSON-LD" : e.tagName)))];
      add("R-HEAD", "fail", site, F, "<noscript><img> closes <head> early", `without JS, ${p.noJsBodyTags.length} head tags land in <body>: ${kinds.slice(0, 8).join(", ")}${kinds.length > 8 ? ", ..." : ""}`);
    }

    // R-CANONICAL ------------------------------------------------------------
    if (p.indexable) {
      if (p.canonicals.length === 0) add("R-CANONICAL", "fail", site, F, "missing");
      else {
        const href = attr(p.canonicals[0], "href") ?? "";
        if (!/^https:\/\//.test(href)) add("R-CANONICAL", "fail", site, F, href, "not absolute https");
        else if (href !== p.expectedUrl) add("R-CANONICAL", "fail", site, F, href, `expected ${p.expectedUrl}`);
        if (/[A-Z]/.test(new URL(href, cfg.url).pathname)) add("R-CASE", "fail", site, F, href, "uppercase canonical");
        const ogUrl = p.og.url[0] && attr(p.og.url[0], "content");
        if (ogUrl && ogUrl !== href) add("R-CANONICAL", "review", site, F, ogUrl, "og:url differs from canonical");
      }
    }

    // R-HREFLANG -------------------------------------------------------------
    if (p.indexable) {
      const alts = p.alternates.map((a) => ({ lang: attr(a, "hreflang"), href: attr(a, "href") }));
      if (!alts.length) add("R-HREFLANG", "fail", site, F, "no hreflang");
      else {
        if (!alts.some((a) => a.href === p.expectedUrl)) add("R-HREFLANG", "fail", site, F, "no self-referencing hreflang");
        if (!alts.some((a) => a.lang === "x-default")) add("R-HREFLANG", "review", site, F, "no x-default");
        const langs = alts.map((a) => a.lang);
        const dupLang = langs.filter((l, i) => langs.indexOf(l) !== i);
        if (dupLang.length) add("R-HREFLANG", "fail", site, F, dupLang.join(","), "duplicate hreflang value");
        for (const a of alts) {
          let u;
          try {
            u = new URL(a.href);
          } catch {
            add("R-HREFLANG", "fail", site, F, a.href, "not absolute");
            continue;
          }
          if (u.host !== host) continue; // cross-domain: checked in auditCrossDomain
          const f = fileForPath(u.pathname);
          const tp = f && byFile.get(f);
          if (!tp) add("R-HREFLANG", "fail", site, F, a.href, "alternate does not resolve to a page");
          else if (!tp.indexable) add("R-HREFLANG", "fail", site, F, a.href, "alternate is noindex");
          else if (!tp.alternates.some((b) => attr(b, "href") === p.expectedUrl))
            add("R-HREFLANG", "fail", site, F, a.href, "alternate does not link back (not reciprocal)");
        }
      }
    }

    // R-404 ------------------------------------------------------------------
    if (p.is404) {
      if (p.robots.length !== 1 || !/noindex/.test(p.robotsContent)) add("R-404", "fail", site, F, p.robotsContent || "no robots meta", "want exactly one robots meta with noindex");
      const hrefs = p.anchors.map((a) => attr(a, "href") ?? "");
      const paths = hrefs.map(internalPath).filter(Boolean).map((x) => S.barePath(x));
      for (const need of ["/", "/products/", "/pricing/", "/help/", "/contact-sales/"])
        if (!paths.includes(need)) add("R-404", "fail", site, F, need, "404 does not link here");
      for (const h of hrefs) {
        if (internalPath(h) || h.startsWith("#") || !/^https?:/.test(h)) continue;
        const hh = new URL(h).host;
        if (hh !== cfg.appHost) add("R-404", "fail", site, F, h, "external link on 404");
      }
      if (p.h1s.length > 1) add("R-404", "review", site, F, `${p.h1s.length} <h1> (one per locale block, hidden)`, "fine for a noindex page; keep in mind if it is ever indexed");
    }

    // R-THIN -----------------------------------------------------------------
    const bareRel = p.bare.replace(/^\//, "");
    for (const u of UTILITY_PATTERNS)
      if (u.re.test(bareRel) && !u.indexable) {
        if (p.indexable) add("R-THIN", "fail", site, F, p.bare, `indexable utility page (${u.why}): decide noindex,follow + drop from sitemap, or document why it ranks`);
      }
    if (p.noindex && !p.is404 && /nofollow/.test(p.robotsContent)) add("R-THIN", "review", site, F, p.robotsContent, "noindex page also nofollow; prefer noindex, follow");
    const words = p.mainText.split(/\s+/).filter(Boolean).length;
    if (p.indexable && words < 150) add("R-THIN", "review", site, F, `${words} words of main text`, "thin page");

    if (!p.indexable) continue; // the rest applies to indexable pages only

    const G = g(p.locale);
    // R-TITLE ----------------------------------------------------------------
    const title = p.title ?? "";
    if (!title) add("R-TITLE", "fail", site, F, "empty title");
    else {
      if (len(title) > 60) add("R-TITLE", "fail", site, F, title, `${len(title)} chars > 60`);
      if (brandCount(title) > 1) add("R-TITLE", "fail", site, F, title, "brand appears twice");
      for (const m of title.matchAll(MISCASED_BRAND_RE)) if (m[1] !== "Dicta") add("R-TITLE", "fail", site, F, title, `brand casing "${m[1]}"`);
      const core = norm(stripBrand(title.replace(/\s*[|–—-]\s*Dicta\s*$/, "")));
      if (core.split(" ").filter((w) => w.length > 2).length < 2) add("R-TITLE", "review", site, F, title, "no keyword besides the brand");
      (G.titles.get(title) ?? G.titles.set(title, []).get(title)).push(F);
    }
    // R-DESC -----------------------------------------------------------------
    const desc = p.description ?? "";
    if (!desc) add("R-DESC", "fail", site, F, "missing/empty description");
    else {
      const n = len(desc);
      if (n < 70 || n > 155) add("R-DESC", "fail", site, F, desc, `${n} chars (want 70-155)`);
      if (/\p{Extended_Pictographic}/u.test(desc)) add("R-DESC", "fail", site, F, desc, "emoji");
      (G.descs.get(desc) ?? G.descs.set(desc, []).get(desc)).push(F);
      for (const s of desc.split(/(?<=[.!?。])\s+/).map((x) => x.trim()).filter((x) => len(x) >= 25))
        (G.sentences.get(s) ?? G.sentences.set(s, new Set()).get(s)).add(F);
    }
    // R-H1 -------------------------------------------------------------------
    if (p.h1s.length !== 1) add("R-H1", "fail", site, F, `${p.h1s.length} <h1>`, p.h1s.map((h) => textOf(h)).join(" || ").slice(0, 160));
    if (p.h1s.length) {
      const h1 = textOf(p.h1s[0]);
      if (!h1) add("R-H1", "fail", site, F, "empty <h1>");
      if (len(h1) > 70) add("R-H1", "fail", site, F, h1, `${len(h1)} chars > 70`);
      (G.h1s.get(h1) ?? G.h1s.set(h1, []).get(h1)).push(F);
      if (/^\/(products|ai)\/([^/]+\/)?$/.test(p.bare) || /^\/solutions\/[^/]+\/$/.test(p.bare)) {
        const tw = new Set(norm(stripBrand(title)).split(" ").filter((w) => len(w) >= 4).map((w) => w.slice(0, 5)));
        const hw = norm(stripBrand(h1)).split(" ").filter((w) => len(w) >= 4).map((w) => w.slice(0, 5));
        if (!hw.some((w) => tw.has(w))) add("R-H1", "review", site, F, h1, `shares no keyword with the title "${title}" (slogan-only H1?)`);
      }
    }

    // JSON-LD ----------------------------------------------------------------
    for (const e of p.ldErrors) add("R-SCHEMA-TEXT", "fail", site, F, e, "JSON-LD does not parse");
    const ldStrings = [];
    const walkLd = (v, path) => {
      if (typeof v === "string") ldStrings.push({ path, v });
      else if (Array.isArray(v)) v.forEach((x, i) => walkLd(x, `${path}[${i}]`));
      else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walkLd(x, path ? `${path}.${k}` : k);
      else if (v === null) ldStrings.push({ path, v: "null" });
    };
    p.ld.forEach((o, i) => walkLd(o, `${o["@type"] ?? "?"}#${i}`));
    for (const { path, v } of ldStrings) {
      if (/^(undefined|null|NaN|\[object Object\])$/.test(v) || /undefined|\[object Object\]/.test(v))
        add("R-SCHEMA-URLS", "fail", site, F, `${path} = ${v.slice(0, 80)}`, "placeholder value in JSON-LD");
      const isUrlKey = /(^|\.)(url|item|@id|logo|image|sameAs|contentUrl|thumbnailUrl|mainEntityOfPage|downloadUrl|installUrl)(\[\d+\])?$/.test(path);
      if (/^https?:\/\//.test(v) || (isUrlKey && v.length && !v.startsWith("#"))) {
        if (path.endsWith("@context")) continue;
        let u;
        try {
          u = new URL(v);
        } catch {
          add("R-SCHEMA-URLS", "fail", site, F, `${path} = ${v}`, "relative URL");
          continue;
        }
        if (u.protocol !== "https:") add("R-SCHEMA-URLS", "fail", site, F, `${path} = ${v}`, "not https");
        if (u.host === host) {
          if (/[A-Z]/.test(u.pathname)) add("R-CASE", "fail", site, F, v, "uppercase in JSON-LD URL");
          const f = fileForPath(u.pathname);
          if (!f) add("R-SCHEMA-URLS", "fail", site, F, `${path} = ${v}`, "does not resolve to a built file");
          else if (f.endsWith(".html") && !byFile.get(f)) add("R-SCHEMA-URLS", "fail", site, F, `${path} = ${v}`, "points at a redirect stub");
          else if (f.endsWith(".html") && !u.pathname.endsWith("/")) add("R-SCHEMA-URLS", "fail", site, F, `${path} = ${v}`, "unslashed (redirect hop)");
        } else if (!KNOWN_EXTERNAL_HOSTS.some((re) => re.test(u.host)))
          add("R-SCHEMA-URLS", /dicta\.(uz|live)$/.test(u.host) ? "fail" : "review", site, F, `${path} = ${v}`, `foreign host ${u.host}`);
      } else if (/[<>\r\n]/.test(v) || /\*\*|__|\]\(|^#{1,6} |`/.test(v)) {
        add("R-SCHEMA-TEXT", "fail", site, F, `${path}: ${v.slice(0, 100)}`, "markup / line break in JSON-LD text");
      }
    }
    const types = (o) => [].concat(o["@type"] ?? []);
    const ofType = (t) => p.ld.filter((o) => types(o).includes(t));
    const bodyNorm = norm(p.bodyText);

    // R-SCHEMA-FAQ
    for (const faq of ofType("FAQPage")) {
      const qs = [].concat(faq.mainEntity ?? []);
      if (!qs.length) {
        add("R-SCHEMA-FAQ", "fail", site, F, "FAQPage with empty mainEntity");
        continue;
      }
      for (const q of qs) {
        const qn = norm(q.name ?? "");
        const an = norm(q.acceptedAnswer?.text ?? "");
        if (!qn || !bodyNorm.includes(qn)) add("R-SCHEMA-FAQ", "fail", site, F, q.name, "question not visible on the page");
        if (!an) add("R-SCHEMA-FAQ", "fail", site, F, q.name, "empty answer");
        else if (!bodyNorm.includes(an)) add("R-SCHEMA-FAQ", "fail", site, F, (q.acceptedAnswer.text ?? "").slice(0, 100), "answer text differs from the visible answer");
      }
    }
    // R-SCHEMA-OFFER
    const ldJson = JSON.stringify(p.ld);
    if (/"itemCondition"/.test(ldJson)) add("R-SCHEMA-OFFER", "fail", site, F, "itemCondition", "not valid for software");
    if (/"aggregateRating"|"review"\s*:/.test(ldJson)) add("R-SCHEMA-OFFER", "fail", site, F, "aggregateRating/review", "no real ratings exist");
    for (const app of [...ofType("SoftwareApplication"), ...ofType("MobileApplication"), ...ofType("WebApplication")]) {
      const offers = [].concat(app.offers ?? []);
      const key = p.bare.replace(/^\/|\/$/g, "");
      if (PAID_ONLY_ROUTES.has(key)) {
        for (const o of offers)
          if (types(o).includes("Offer") && String(o.price) === "0") add("R-SCHEMA-OFFER", "fail", site, F, `${app.name}: price 0`, "paid-only product advertised as free");
      }
      for (const o of offers) {
        if (types(o).includes("Offer") && (o.price === undefined || !o.priceCurrency)) add("R-SCHEMA-OFFER", "fail", site, F, JSON.stringify(o).slice(0, 100), "Offer without price + priceCurrency");
        if (types(o).includes("AggregateOffer")) {
          if (o.lowPrice === undefined || o.highPrice === undefined || !o.priceCurrency) add("R-SCHEMA-OFFER", "fail", site, F, JSON.stringify(o).slice(0, 100), "AggregateOffer needs lowPrice, highPrice, priceCurrency");
          else add("R-SCHEMA-OFFER", "review", site, F, `${o.lowPrice}-${o.highPrice} ${o.priceCurrency}`, "check against the live catalog");
        }
      }
      if (!app.name) add("R-SCHEMA-OFFER", "fail", site, F, "SoftwareApplication without name");
      const currencies = new Set(offers.map((o) => o.priceCurrency).filter(Boolean));
      if (site === "global" && currencies.size && !currencies.has("USD"))
        add("R-SCHEMA-OFFER", "review", site, F, `${app.name}: offers only in ${[...currencies].join(", ")}`, "dicta.live shows USD by default (pricing page); confirm the currency");
    }
    // R-SCHEMA-ORG (homepages)
    const orgs = ofType("Organization").filter((o) => o.name);
    if (p.bare === "/") {
      if (orgs.length !== 1) add("R-SCHEMA-ORG", "fail", site, F, `${orgs.length} Organization`);
      for (const o of orgs) {
        if (o.name !== "Dicta") add("R-SCHEMA-ORG", "fail", site, F, `name=${o.name}`);
        if (String(o.url).replace(/\/$/, "") !== cfg.url) add("R-SCHEMA-ORG", "fail", site, F, `url=${o.url}`);
        if (!o.description) add("R-SCHEMA-ORG", "fail", site, F, "no description");
        const logo = typeof o.logo === "string" ? o.logo : o.logo?.url;
        if (!logo) add("R-SCHEMA-ORG", "fail", site, F, "no logo");
        else {
          if (/favicon|apple-touch-icon|android-chrome/.test(logo)) add("R-SCHEMA-ORG", "fail", site, F, logo, "logo is an app/fav icon, not a logo asset");
          if (!/\.(png|jpe?g|webp|gif)$/i.test(logo)) add("R-SCHEMA-ORG", "fail", site, F, logo, "logo is not a raster image");
          const lf = (() => {
            try {
              const u = new URL(logo);
              return u.host === host ? fileForPath(u.pathname) : null;
            } catch {
              return null;
            }
          })();
          const dim = lf && imageSize(join(S.dist, lf));
          if (lf && (!dim || dim.w < 112 || dim.h < 112)) add("R-SCHEMA-ORG", "fail", site, F, logo, `logo ${dim ? `${dim.w}x${dim.h}` : "unreadable"} (< 112px)`);
        }
        const same = [].concat(o.sameAs ?? []);
        for (const s of same) add("R-SCHEMA-ORG", "review", site, F, s, "sameAs: confirm it is a real Dicta profile (nav.ts SOCIAL_LINKS)");
      }
      if (!ofType("WebSite").length) add("R-SCHEMA-ORG", "fail", site, F, "no WebSite schema on homepage");
    } else if (orgs.some((o) => !o["@id"] && Object.keys(o).length > 3)) {
      add("R-SCHEMA-ORG", "review", site, F, "inline Organization", "reference the site Organization by @id instead of redefining it");
    }
    // R-SCHEMA-CRUMBS
    const crumbsLd = ofType("BreadcrumbList")[0];
    if (p.breadcrumbNavs.length) {
      const nav = p.breadcrumbNavs[0];
      const items = findAll(nav, (e) => e.tagName === "a" || (e.tagName === "span" && attr(e, "aria-current") === "page"));
      const visible = items.map((e) => ({ name: textOf(e), href: e.tagName === "a" ? attr(e, "href") : null }));
      if (!crumbsLd) add("R-SCHEMA-CRUMBS", "fail", site, F, visible.map((v) => v.name).join(" > "), "visible breadcrumb without BreadcrumbList");
      else {
        const ldItems = [].concat(crumbsLd.itemListElement ?? []).sort((a, b) => a.position - b.position);
        const ldNames = ldItems.map((i) => i.name ?? i.item?.name);
        const visNames = visible.map((v) => v.name);
        if (norm(ldNames.join("|")) !== norm(visNames.join("|")))
          add("R-SCHEMA-CRUMBS", "fail", site, F, `visible: ${visNames.join(" > ")} | JSON-LD: ${ldNames.join(" > ")}`, "names differ");
        else
          visible.forEach((v, i) => {
            const it = ldItems[i]?.item;
            const ldUrl = typeof it === "string" ? it : it?.["@id"];
            if (v.href && ldUrl && new URL(v.href, cfg.url).pathname !== new URL(ldUrl).pathname)
              add("R-SCHEMA-CRUMBS", "fail", site, F, `${v.name}: ${v.href} vs ${ldUrl}`, "url differs");
          });
      }
    } else if (crumbsLd) add("R-SCHEMA-CRUMBS", "review", site, F, "BreadcrumbList without a visible breadcrumb");
    // R-SCHEMA-DATES
    for (const post of [...ofType("BlogPosting"), ...ofType("Article")]) {
      const visible = p.times.map((t) => attr(t, "datetime")).filter(Boolean);
      const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null);
      if (!post.datePublished) add("R-SCHEMA-DATES", "fail", site, F, "no datePublished");
      else if (day(post.datePublished) !== day(visible[0])) add("R-SCHEMA-DATES", "fail", site, F, `datePublished ${post.datePublished} vs visible ${visible[0]}`);
      if (post.dateModified) {
        const visUpdated = visible.slice(1).map(day);
        if (!visUpdated.includes(day(post.dateModified)))
          add("R-SCHEMA-DATES", "fail", site, F, `dateModified ${post.dateModified}`, day(post.dateModified) === day(post.datePublished) ? "dateModified = datePublished; no real update date (omit it)" : "no visible update date matches");
      }
    }

    // R-BRAND ----------------------------------------------------------------
    const brandSources = [
      ["title", title],
      ["description", desc],
      ...p.mainTextNodes.map((t) => ["text", t]),
      ...ldStrings.filter((s) => !/url|@id|item$|logo|image|sameAs/.test(s.path)).map((s) => [`JSON-LD ${s.path}`, s.v]),
    ];
    for (const [where, s] of brandSources) {
      for (const m of String(s).matchAll(MISCASED_BRAND_RE))
        if (m[1] !== "Dicta") add("R-BRAND", "fail", site, F, `${where}: …${String(s).slice(Math.max(0, m.index - 20), m.index + 30)}…`, `"${m[1]}"`);
      const dbl = String(s).search(/\bDicta\s+Dicta\b/);
      if (dbl === -1 && /\.name$/.test(where) && brandCount(s) > 1) add("R-BRAND", "fail", site, F, `${where}: ${s}`, "brand twice in a schema name");
      if (dbl !== -1) add("R-BRAND", "fail", site, F, `${where}: …${String(s).slice(Math.max(0, dbl - 30), dbl + 50)}…`, "doubled brand");
    }
    const appName = [...ofType("SoftwareApplication")].map((a) => a.name)[0];
    const lastCrumb = p.breadcrumbNavs[0] && textOf(findAll(p.breadcrumbNavs[0], (e) => attr(e, "aria-current") === "page")[0] ?? { childNodes: [] });
    if (appName && lastCrumb && norm(appName) !== norm(lastCrumb) && norm(appName) !== norm(`Dicta ${lastCrumb}`))
      add("R-BRAND", "fail", site, F, `SoftwareApplication "${appName}" vs nav "${lastCrumb}"`, "product name differs from the nav name");

    // R-SPELL ------------------------------------------------------------------
    for (const t of p.mainTextNodes)
      for (const m of t.matchAll(/(?<![\p{L}\p{N}])(\p{L}{2,})\s+\1(?![\p{L}\p{N}])/gu))
        if (!/^dicta$/i.test(m[1])) add("R-SPELL", "review", site, F, `"${m[0]}" in "${t.slice(0, 80)}"`, "doubled word");
    if (p.locale === "en" && enDict) {
      const text = [title, desc, p.mainOwnText, ...p.imgs.map((i) => attr(i, "alt") ?? "")].join(" ");
      for (const m of text.matchAll(/(?<![\p{L}'’])[a-z]{4,}(?![\p{L}'’])/gu)) {
        const w = m[0];
        if (BRITISH_RE.test(w) && !NOT_BRITISH.has(w)) (S._british ??= new Map()).set(w, (S._british.get(w) ?? new Set()).add(F));
        else if (!isEnWord(w, enDict)) (S._unknown ??= new Map()).set(w, (S._unknown.get(w) ?? new Set()).add(F));
      }
    } else if (p.locale !== "en") (S._nonEnLocales ??= new Set()).add(p.locale);

    // Links ----------------------------------------------------------------------
    for (const a of p.anchors) {
      const href = attr(a, "href");
      const text = textOf(a);
      const label = attr(a, "aria-label") ?? "";
      const target = attr(a, "target");
      const rel = (attr(a, "rel") ?? "").toLowerCase().split(/\s+/);
      if (target === "_blank") {
        if (!rel.includes("noopener") && !rel.includes("noreferrer")) add("R-NOOPENER", "fail", site, F, href, "target=_blank without rel=noopener");
        else if (!rel.includes("noreferrer")) add("R-NOOPENER", "review", site, F, href, "noopener without noreferrer");
      }
      const ip = internalPath(href);
      if (!ip) continue;
      // R-ANCHOR
      const visible = anchorNorm(text || label);
      const stripped = visible.replace(/ ?[→›»←‹«>]+$/, "").trim();
      if (GENERIC_ANCHORS.has(stripped)) add("R-ANCHOR", "fail", site, F, `"${text || label}" → ${href}`, text ? "" : "aria-label only");
      else if (SOFT_GENERIC_ANCHORS.has(stripped)) add("R-ANCHOR", "review", site, F, `"${text || label}" → ${href}`, "listing link; name the collection");
      // R-IMGLINK
      if (!text) {
        const imgs = findAll(a, (e) => e.tagName === "img");
        const svgs = findAll(a, (e) => e.tagName === "svg");
        if (imgs.length || svgs.length) {
          const alt = imgs.map((i) => (attr(i, "alt") ?? "").trim()).filter(Boolean).join(" ");
          const svgLabel = svgs.map((s) => attr(s, "aria-label") ?? textOf(findAll(s, (e) => e.tagName === "title")[0] ?? { childNodes: [] })).filter(Boolean).join(" ");
          if (!alt && !label.trim() && !svgLabel) add("R-IMGLINK", "fail", site, F, href, "image-only link without alt/aria-label");
          else if (!alt && imgs.length && label.trim()) add("R-IMGLINK", "review", site, F, `${href} (aria-label "${label}")`, "img alt is empty; the playbook asks for alt on the image (e.g. alt=\"Dicta\" on the logo)");
        }
      }
      // R-CASE + R-SLASH
      if (/[A-Z]/.test(ip)) add("R-CASE", "fail", site, F, href, "uppercase internal path");
      if (redirects.isRedirected(ip)) add("R-SLASH", "fail", site, F, href, "links a redirect source");
      else if (!ip.endsWith("/") && !/\.[a-z0-9]+$/i.test(ip)) add("R-SLASH", "fail", site, F, href, "missing trailing slash");
      else {
        const tf = fileForPath(ip);
        const target = tf && byFile.get(tf);
        const frag = href.match(/#([^?#]+)$/)?.[1];
        if (!tf) add("R-SLASH", "fail", site, F, href, "broken internal link (no built page)");
        else if (tf.endsWith(".html") && !target) add("R-SLASH", "fail", site, F, href, "links a meta-refresh stub");
        else if (target && frag && !target.ids.has(decodeURIComponent(frag)))
          add("R-SLASH", "fail", site, F, href, `#${frag} does not exist on the target page`);
      }
    }
    for (const l of [...p.alternates, ...p.canonicals]) {
      const h = attr(l, "href") ?? "";
      try {
        if (/[A-Z]/.test(new URL(h).pathname)) add("R-CASE", "fail", site, F, h, "uppercase in head URL");
      } catch {}
    }

    // Images ---------------------------------------------------------------------
    for (const img of p.imgs) {
      const src = attr(img, "src") ?? "";
      const alt = attr(img, "alt");
      const w = attr(img, "width");
      const h = attr(img, "height");
      const style = attr(img, "style") ?? "";
      const cls = attr(img, "class") ?? "";
      if (!(w && h) && !/aspect-ratio/.test(style) && !/(^|\s)aspect-/.test(cls)) add("R-IMG-DIMS", "fail", site, F, src, "no width/height or aspect-ratio");
      if (alt === undefined) add("R-IMG-ALT", "fail", site, F, src, "no alt attribute");
      else if (GENERIC_ALTS.has(norm(alt))) add("R-IMG-ALT", "fail", site, F, `${src} alt="${alt}"`, "generic alt");
      else if (len(alt) > 150) add("R-IMG-ALT", "review", site, F, `alt="${alt.slice(0, 80)}…"`, `${len(alt)} chars; long alt`);
      else if (/!$/.test(alt.trim())) add("R-IMG-ALT", "review", site, F, `alt="${alt}"`, "reads like a slogan");
      if (alt === "" && !inChrome(img) && attr(img, "aria-hidden") !== "true" && Number(w) >= 300 && !ancestors(img).some((a) => attr(a, "aria-hidden") === "true"))
        (S._emptyAltContent ??= []).push({ F, src });
      // R-IMG-SIZE: the candidate a 1x screen downloads
      const chosen = servedAt1x(img, ancestors(img).find((a) => a.tagName === "picture"));
      for (const c of chosen) {
        const ip = internalPath(c);
        if (!ip) continue;
        const f = fileForPath(ip);
        if (!f) {
          add("R-IMG-SIZE", "fail", site, F, c, "image file missing");
          continue;
        }
        const size = statSync(join(S.dist, f)).size;
        const rec = seenImg.get(f) ?? seenImg.set(f, { size, pages: new Set() }).get(f);
        rec.pages.add(F);
      }
    }

    // R-LCP --------------------------------------------------------------------
    const lcp = lcpCandidate(p);
    if (lcp) {
      const tpl = templateOf(p.bare);
      const issues = [];
      const src = attr(lcp, "src");
      if (attr(lcp, "loading") === "lazy") issues.push("loading=lazy");
      if (attr(lcp, "fetchpriority") !== "high") issues.push("no fetchpriority=high");
      const srcset = attr(lcp, "srcset");
      const sizes = attr(lcp, "sizes");
      const pic = ancestors(lcp).find((a) => a.tagName === "picture");
      // Inside a <picture> the browser fetches the first <source> whose type it
      // supports, else the <img>: a correct preload names one of those sets,
      // with the same sizes, and carries the <source>'s type (so a browser
      // without that format skips it instead of fetching a file it cannot use).
      const sets = [
        ...(pic ? findAll(pic, (e) => e.tagName === "source") : []).map((e) => ({ srcset: attr(e, "srcset"), sizes: attr(e, "sizes") ?? sizes, type: attr(e, "type") })),
        { srcset: srcset ?? src, sizes: srcset ? sizes : undefined, type: undefined },
      ].filter((x) => x.srcset);
      // A preload names a set by imagesrcset, or a single file by href.
      const preKey = (l) => attr(l, "imagesrcset") ?? attr(l, "href");
      const pre = p.preloads.find((l) => sets.some((x) => preKey(l) === x.srcset)) ?? p.preloads.find((l) => attr(l, "href") === src);
      const hit = pre && sets.find((x) => preKey(pre) === x.srcset);
      if (!pre) issues.push("not preloaded");
      else if (!hit) issues.push("preload srcset/sizes differ from <img>");
      else {
        if ((hit.sizes ?? null) !== (attr(pre, "imagesizes") ?? null)) issues.push("preload imagesizes differ from the image's sizes");
        if (hit.type && attr(pre, "type") !== hit.type) issues.push(`preload of a ${hit.type} <source> without type="${hit.type}"`);
        if (!hit.type && sets.length > 1) issues.push("preload names the <img> fallback, but the <picture> serves a <source> first (double download)");
      }
      const avif = pic && findAll(pic, (e) => e.tagName === "source" && /avif/.test(attr(e, "type") ?? "")).length;
      if (!avif) issues.push("no AVIF <picture> source");
      for (const c of servedAt1x(lcp, pic)) {
        const ip = internalPath(c);
        const f = ip && fileForPath(ip);
        if (f) {
          const kb = statSync(join(S.dist, f)).size / 1024;
          if (kb > 120) issues.push(`${Math.round(kb)} KB at 1x > 120 KB`);
        }
      }
      const hard = issues.filter((i) => !/AVIF/.test(i));
      const key = `${tpl}`;
      const rec = lcpByTemplate.get(key) ?? lcpByTemplate.set(key, { pages: [], hard: new Set(), soft: new Set(), src }).get(key);
      rec.pages.push(F);
      hard.forEach((i) => rec.hard.add(i));
      issues.filter((i) => /AVIF/.test(i)).forEach((i) => rec.soft.add(i));
      for (const i of hard) add("R-LCP", "fail", site, F, `${src}`, i);
      if (issues.some((i) => /AVIF/.test(i))) add("R-LCP", "review", site, F, src, "no AVIF <picture> source (Picture where astro:assets allows)");
    }

    // R-CITE -------------------------------------------------------------------
    const mainEls = findAll(p.main, (e) => (e.tagName === "dl" || e.tagName === "table") && !inChrome(e));
    if (/^\/(products\/[^/]+|ai(\/[^/]+)?)\/$/.test(p.bare) && !mainEls.length)
      add("R-CITE", "fail", site, F, p.bare, "no 'At a glance' <dl>/<table> with verifiable facts");
    if (p.bare === "/" && !mainEls.length) add("R-CITE", "fail", site, F, "/", "homepage has no facts block (<dl>/<table>)");
    if (p.bare === "/help/") {
      const faq = ofType("FAQPage")[0];
      // Questions in the page content only: the header's menu toggles and the
      // footer's disclosure buttons are not questions.
      const visibleQs = findAll(p.main, (e) => (e.tagName === "summary" || (e.tagName === "button" && attr(e, "aria-expanded") !== undefined)) && !inChrome(e)).length;
      if (!faq) add("R-CITE", "fail", site, F, "/help/", "Help has no FAQPage");
      else if (visibleQs && [].concat(faq.mainEntity ?? []).length < visibleQs)
        add("R-CITE", "review", site, F, `${[].concat(faq.mainEntity).length} FAQ entries vs ${visibleQs} visible questions`, "FAQPage should carry the full help FAQ");
    }
    // Quoted text (an example title, a sample line) is not a claim about Dicta.
    const unquoted = p.mainText.replace(/«[^»]*»|“[^”]*”|"[^"]*"/g, " ");
    for (const m of unquoted.matchAll(/\d[\d\s.,]*\s?(\+|k\b|тыс|ming)?\s?(users|customers|companies|teams|clients|пользовател\p{L}*|клиент\p{L}*|компани\p{L}*|foydalanuvchi\p{L}*|mijoz\p{L}*|kompaniya\p{L}*|مستخدم\p{L}*|عميل|شركة)/giu))
      add("R-CITE", "review", site, F, m[0].trim(), "user/customer count: confirm it is verifiable");
  }

  // ---- uniqueness per site+locale -------------------------------------------
  for (const [locale, G] of groups) {
    for (const [title, fs] of G.titles) if (fs.length > 1) for (const f of fs) add("R-TITLE", "fail", site, f, title, `duplicate title in ${locale} (${fs.length} pages)`);
    for (const [d, fs] of G.descs) if (fs.length > 1) for (const f of fs) add("R-DESC", "fail", site, f, d.slice(0, 90), `duplicate description in ${locale} (${fs.length} pages)`);
    for (const [h, fs] of G.h1s) if (fs.length > 1) for (const f of fs) add("R-H1", "fail", site, f, h, `duplicate H1 in ${locale} (${fs.length} pages)`);
    for (const [s, fs] of G.sentences)
      if (fs.size >= 3 && !G.descs.has(s)) add("R-DESC", "fail", site, [...fs][0], s, `boilerplate sentence shared by ${fs.size} descriptions in ${locale}: ${[...fs].slice(0, 4).join(", ")}${fs.size > 4 ? ", ..." : ""}`);
  }

  // ---- R-LINK-HOME ------------------------------------------------------------
  for (const locale of cfg.locales) {
    const home = byFile.get(locale === cfg.defaultLocale ? "index.html" : `${locale}/index.html`);
    if (!home) continue;
    const linked = new Set(home.anchors.map((a) => internalPath(attr(a, "href"))).filter(Boolean));
    const pre = S.prefixOf(locale);
    const targets = indexable
      .filter((p) => p.locale === locale)
      .map((p) => p.bare)
      .filter((b) => /^\/(products|ai|solutions)\/([^/]+\/)?$/.test(b) || /^\/(pricing|contact-sales|security|blog)\/$/.test(b));
    for (const b of targets) if (!linked.has(pre + b)) add("R-LINK-HOME", "fail", site, home.file, pre + b, "homepage has no <a href> to it");
  }

  // ---- image sizes --------------------------------------------------------------
  for (const [f, { size, pages: ps }] of seenImg)
    if (size > 100 * 1024) add("R-IMG-SIZE", "fail", site, f, `${Math.round(size / 1024)} KB`, `served at 1x on ${ps.size} page(s), e.g. ${[...ps][0]}`);
  // Raw public assets that ship (blog covers etc.) even if only referenced in og/preload.
  for (const f of S.files.filter((x) => /^blog\/.*\.(png|jpe?g|webp|avif)$/i.test(x))) {
    const size = statSync(join(S.dist, f)).size;
    if (size > 100 * 1024 && !seenImg.has(f))
      add("R-IMG-SIZE", "review", site, f, `${Math.round(size / 1024)} KB`, "not shown in any page <img> (share/og image only); over 100 KB");
  }
  if (S._emptyAltContent?.length) {
    const bySrc = new Map();
    for (const { F, src } of S._emptyAltContent) bySrc.set(src, (bySrc.get(src) ?? new Set()).add(F));
    for (const [src, fs] of bySrc) add("R-IMG-ALT", "review", site, [...fs][0], src, `alt="" on a >=300px image in main content on ${fs.size} page(s): decorative or content?`);
  }

  // ---- R-SPELL (en) --------------------------------------------------------------
  if (S._unknown)
    for (const [w, fs] of [...S._unknown].sort((a, b) => b[1].size - a[1].size))
      add("R-SPELL", "review", site, [...fs][0], w, `not in the system dictionary (${fs.size} page(s))`);
  for (const [w, fs] of S._british ?? [])
    add("R-SPELL", "review", site, [...fs][0], w, `British spelling on an en-US page (${fs.size} page(s)); pick one variety`);
  for (const l of S._nonEnLocales ?? []) add("R-SPELL", "review", site, `${l}/*`, l, "no automatic spelling check for this locale: native read needed");

  // ---- R-DUP within the site -------------------------------------------------------
  const shingles = new Map();
  for (const p of indexable) shingles.set(p.file, shingleSet(p.mainText));
  for (const locale of cfg.locales) {
    const ps = indexable.filter((p) => p.locale === locale && shingles.get(p.file).size >= 40);
    for (let i = 0; i < ps.length; i++)
      for (let j = i + 1; j < ps.length; j++) {
        const sim = jaccard(shingles.get(ps[i].file), shingles.get(ps[j].file));
        if (sim >= 0.85) add("R-DUP", "fail", site, ps[i].file, `${ps[i].file} ~ ${ps[j].file}`, `main-text similarity ${sim.toFixed(2)}`);
        else if (sim >= 0.6) add("R-DUP", "review", site, ps[i].file, `${ps[i].file} ~ ${ps[j].file}`, `main-text similarity ${sim.toFixed(2)}`);
      }
  }
  S._shingles = shingles;
  S._byFile = byFile;
}

/** British spellings on an en-US site (hreflang en-US): flagged so the copy picks one variety. */
const BRITISH_RE = /^(?:\w*(?:isation|isations|ise|ises|ised|ising)|licence|licences|\w*labelled|\w*labelling|colour\w*|behaviour\w*|centre|centres|favourite\w*|catalogue\w*|cancelled|travelled)$/;
const NOT_BRITISH = new Set(["advise", "advised", "advises", "advising", "promise", "promised", "promises", "noise", "noises", "otherwise", "precise", "concise", "expertise", "enterprise", "enterprises", "exercise", "exercises", "exercised", "premise", "premises", "raise", "raised", "raises", "rise", "rises", "arise", "arises", "wise", "praise", "surprise", "surprised", "surprising", "devise", "revise", "revised", "supervise", "supervised", "televise", "comprise", "comprises", "compromise", "disguise", "franchise", "merchandise", "cruise", "bruise", "poise", "paradise", "despise", "chastise", "improvise", "excise", "incise", "demise", "guise", "anise", "treatise", "mortise", "tortoise", "porpoise", "turquoise", "reprise", "apprise", "circumcise", "likewise", "clockwise", "concise", "advertise", "advertised", "advertising", "rising", "raising", "promising", "exercising", "advising", "revising", "supervising", "comprising", "praising", "cruising", "improvising", "despising", "devising", "surmise", "wisest", "noisiest", "isle", "ise", "arising", "uprising", "appraise", "appraised"]);

function isEnWord(w, dict) {
  if (EN_WHITELIST.has(w) || dict.has(w)) return true;
  const tries = [
    w.replace(/s$/, ""),
    w.replace(/es$/, ""),
    w.replace(/ies$/, "y"),
    w.replace(/ied$/, "y"),
    w.replace(/ed$/, ""),
    w.replace(/ed$/, "e"),
    w.replace(/d$/, ""),
    w.replace(/ing$/, ""),
    w.replace(/ing$/, "e"),
    w.replace(/(.)\1ing$/, "$1"),
    w.replace(/(.)\1ed$/, "$1"),
    w.replace(/ly$/, ""),
    w.replace(/ily$/, "y"),
    w.replace(/er$/, ""),
    w.replace(/ers$/, ""),
    w.replace(/ers$/, "e"),
    w.replace(/est$/, ""),
    w.replace(/ness$/, ""),
    w.replace(/ment$/, ""),
    w.replace(/ments$/, ""),
    w.replace(/able$/, ""),
    w.replace(/^re/, ""),
    w.replace(/^un/, ""),
    w.replace(/^pre/, ""),
    w.replace(/^multi/, ""),
  ];
  return tries.some((t) => t !== w && t.length >= 3 && (dict.has(t) || EN_WHITELIST.has(t)));
}

/** The image URLs a 1x screen downloads for this <img> (inside an optional <picture>). */
function servedAt1x(img, picture) {
  const out = [];
  const pick = (srcset, sizes, widthAttr) => {
    const cands = srcset
      .split(/,\s+(?=\S)/)
      .map((c) => c.trim().split(/\s+/))
      .map(([url, d]) => ({ url, d: d ?? "1x" }));
    const xs = cands.filter((c) => /x$/.test(c.d));
    if (xs.length) return (xs.find((c) => parseFloat(c.d) === 1) ?? xs[0]).url;
    const ws = cands.filter((c) => /w$/.test(c.d)).map((c) => ({ ...c, w: parseInt(c.d, 10) })).sort((a, b) => a.w - b.w);
    if (!ws.length) return null;
    // Display width at a 1440px desktop viewport, from `sizes` (or width attr).
    const VW = 1440;
    const toPx = (v) => (/vw$/.test(v) ? (parseFloat(v) / 100) * VW : parseFloat(v));
    let px = Number(widthAttr) || VW;
    if (sizes) {
      // First entry whose media condition holds at the viewport, else the last.
      const entries = sizes.split(/,(?![^(]*\))/).map((s) => s.trim());
      const holds = (cond) => {
        const min = cond.match(/min-width:\s*(\d+)px/);
        const max = cond.match(/max-width:\s*(\d+)px/);
        return (!min || VW >= Number(min[1])) && (!max || VW <= Number(max[1]));
      };
      const hit = entries.find((e) => !/^\(/.test(e) || holds(e.match(/^\(([^)]*)\)/)[1])) ?? entries[entries.length - 1];
      const value = hit.replace(/^\([^)]*\)\s*/, "");
      const min = value.match(/min\(([^)]*)\)/);
      const v = min ? Math.min(...min[1].split(",").map((x) => toPx(x.trim())).filter((x) => !Number.isNaN(x))) : toPx(value);
      if (!Number.isNaN(v)) px = v;
    }
    return (ws.find((c) => c.w >= px) ?? ws[ws.length - 1]).url;
  };
  const srcset = attr(img, "srcset");
  const sizes = attr(img, "sizes");
  out.push(srcset ? pick(srcset, sizes, attr(img, "width")) ?? attr(img, "src") : attr(img, "src"));
  if (picture)
    for (const s of findAll(picture, (e) => e.tagName === "source")) {
      const ss = attr(s, "srcset");
      if (ss) out.push(pick(ss, attr(s, "sizes") ?? sizes, attr(img, "width")));
    }
  return out.filter(Boolean);
}

/** The likely LCP image: the first sizeable content <img> before the first <h2> of the main content. */
function lcpCandidate(p) {
  // An image the page itself marks as high priority is its declared LCP.
  const declared = findAll(p.main, (e) => e.tagName === "img" && attr(e, "fetchpriority") === "high" && !inChrome(e))[0];
  if (declared) return declared;
  let firstH2 = false;
  let found = null;
  const walk = (n) => {
    for (const c of n.childNodes ?? []) {
      if (found || firstH2) return;
      if (!isEl(c)) continue;
      if (isSiteChrome(c) || SKIP_TEXT.has(c.tagName)) continue;
      if (c.tagName === "h2") {
        firstH2 = true;
        return;
      }
      if (c.tagName === "img") {
        const src = attr(c, "src") ?? "";
        const w = Number(attr(c, "width") ?? 0);
        if (!/\.svg($|\?)/.test(src) && (w === 0 || w >= 200) && attr(c, "aria-hidden") !== "true") {
          found = c;
          return;
        }
      }
      walk(c);
    }
  };
  walk(p.main);
  return found;
}

function templateOf(bare) {
  if (bare === "/") return "home";
  const parts = bare.split("/").filter(Boolean);
  if (parts.length === 1) return parts[0];
  if (parts[0] === "blog" && parts[1] === "topic") return "blog/topic/*";
  return `${parts[0]}/*`;
}

function shingleSet(text, k = 5) {
  const toks = norm(text).split(" ").filter(Boolean);
  const out = new Set();
  for (let i = 0; i + k <= toks.length; i++) out.add(toks.slice(i, i + k).join(" "));
  return out;
}

function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  const [s, l] = a.size < b.size ? [a, b] : [b, a];
  for (const x of s) if (l.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}

/** dicta.uz/ru/* vs dicta.live/ru/*, dicta.uz/en/* vs dicta.live/*: same copy on two hosts. */
function auditCrossDomain(sites, add) {
  const uz = sites.find((s) => s.cfg.id === "uz");
  const gl = sites.find((s) => s.cfg.id === "global");
  if (!uz || !gl) return;
  const pairs = [];
  for (const p of uz.pages.filter((x) => !x.stub && x.indexable && (x.locale === "ru" || x.locale === "en"))) {
    const otherPath = gl.prefixOf(p.locale) + p.bare;
    const f = gl.fileForPath(otherPath);
    const q = f && gl._byFile.get(f);
    if (!q || !q.indexable) continue;
    pairs.push([p, q]);
  }
  for (const [p, q] of pairs) {
    const sim = jaccard(uz._shingles.get(p.file), gl._shingles.get(q.file));
    if (sim < 0.6) continue;
    const linksOther = (a, b) =>
      a.alternates.some((l) => attr(l, "href") === b.expectedUrl) || a.canonicals.some((l) => attr(l, "href") === b.expectedUrl);
    const linked = linksOther(p, q) && linksOther(q, p);
    const pairName = `${p.expectedUrl} ~ ${q.expectedUrl}`;
    if (!linked)
      add("R-DUP", sim >= 0.8 ? "fail" : "review", "cross-domain", p.file, pairName, `similarity ${sim.toFixed(2)}; no cross-domain hreflang/canonical between the two hosts`);
    // Both claim the same hreflang for the same language: competing alternates.
    const langP = p.alternates.find((l) => attr(l, "href") === p.expectedUrl);
    const langQ = q.alternates.find((l) => attr(l, "href") === q.expectedUrl);
    if (langP && langQ && attr(langP, "hreflang") === attr(langQ, "hreflang") && !linked)
      add("R-HREFLANG", "fail", "cross-domain", p.file, `${attr(langP, "hreflang")}: ${pairName}`, "two hosts self-declare the same hreflang for the same copy without knowing about each other");
  }

  // Alternates that name the other host: they must resolve to an indexable
  // page there that links back, and both pages must declare the same cluster
  // (same hreflang set, same x-default), or search engines drop the cluster.
  const byHost = new Map(sites.map((s) => [s.host, s]));
  const clusterKey = (pg) => pg.alternates.map((l) => `${attr(l, "hreflang")} ${attr(l, "href")}`).sort().join(" | ");
  for (const S of [uz, gl]) {
    for (const p of S.pages.filter((x) => !x.stub && x.indexable)) {
      for (const href of new Set(p.alternates.map((l) => attr(l, "href")))) {
        let u;
        try {
          u = new URL(href);
        } catch {
          continue;
        }
        const T = byHost.get(u.host);
        if (!T || T === S) continue;
        const f = T.fileForPath(u.pathname);
        const q = f && T._byFile.get(f);
        if (!q) add("R-HREFLANG", "fail", "cross-domain", `${S.cfg.id}/${p.file}`, href, "cross-domain alternate does not resolve to a page");
        else if (!q.indexable) add("R-HREFLANG", "fail", "cross-domain", `${S.cfg.id}/${p.file}`, href, "cross-domain alternate is noindex");
        else if (!q.alternates.some((b) => attr(b, "href") === p.expectedUrl))
          add("R-HREFLANG", "fail", "cross-domain", `${S.cfg.id}/${p.file}`, href, "cross-domain alternate does not link back (not reciprocal)");
        else if (clusterKey(q) !== clusterKey(p))
          add("R-HREFLANG", "fail", "cross-domain", `${S.cfg.id}/${p.file}`, href, "the two pages declare different hreflang clusters");
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Output

export function summarize(result, { examples = 10 } = {}) {
  const lines = [];
  const byRule = new Map();
  for (const f of result.findings) (byRule.get(f.rule) ?? byRule.set(f.rule, []).get(f.rule)).push(f);
  const fails = result.findings.filter((f) => f.severity === "fail").length;
  const reviews = result.findings.length - fails;
  lines.push(`SEO audit: ${result.pagesAudited} pages (${result.stubsSkipped} redirect stubs skipped) in ${result.ms} ms`);
  lines.push(`${fails} fail, ${reviews} review across ${byRule.size} rules`);
  lines.push("");
  for (const rule of Object.keys(RULES)) {
    const fs = byRule.get(rule) ?? [];
    const nf = fs.filter((f) => f.severity === "fail");
    const nr = fs.filter((f) => f.severity === "review");
    const status = nf.length ? "FAIL" : nr.length ? "REVIEW" : "PASS";
    const perSite = {};
    for (const f of fs) perSite[f.site] = (perSite[f.site] ?? 0) + 1;
    lines.push(`[${status}] ${rule} (${nf.length} fail, ${nr.length} review) ${Object.entries(perSite).map(([s, n]) => `${s}:${n}`).join(" ")}`);
    lines.push(`    ${RULES[rule]}`);
    for (const f of [...nf, ...nr].slice(0, examples))
      lines.push(`    - ${f.severity === "fail" ? "F" : "r"} ${f.site}/${f.file}: ${f.value}${f.detail ? ` (${f.detail})` : ""}`);
    if (fs.length > examples) lines.push(`    ... ${fs.length - examples} more`);
  }
  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// CLI

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = process.argv.slice(2);
  const jsonAt = args.indexOf("--json");
  const jsonOut = jsonAt !== -1 ? args[jsonAt + 1] : null;
  const quiet = args.includes("--quiet");
  const dists = args.filter((a, i) => !a.startsWith("--") && (jsonAt === -1 || i !== jsonAt + 1));
  if (!dists.length) {
    console.error("usage: node scripts/seo/audit.mjs dist-uz dist-global [--json out.json] [--quiet]");
    process.exit(2);
  }
  const result = runAudit(dists, { root: process.cwd() });
  if (jsonOut) {
    mkdirSync(dirname(resolve(jsonOut)), { recursive: true });
    writeFileSync(jsonOut, JSON.stringify(result, null, 2));
  }
  if (!quiet) console.log(summarize(result));
  process.exit(result.findings.some((f) => f.severity === "fail") ? 1 : 0);
}

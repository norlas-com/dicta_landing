// Landing block analytics (contract: docs/analytics/landing-funnel-contract.md).
// Which parts of a page visitors see and focus on, which part a CTA click came
// from, and the part they were on when they left. A thin layer on top of the
// first-party sender (firstParty.ts), which owns the queue, session and anon id.
//
// Events: landing_block_viewed (once per block per page view),
// landing_block_time (focus time, at each flush point), landing_cta_clicked,
// landing_exit (at each flush point; the last one per page view wins).
// Everything is swallowed on failure; nothing here may break the page.

type Params = Record<string, string | number | boolean>;
export type Emit = (name: string, params: Params, extra?: { duration_ms?: number }) => void;

interface Block {
  el: Element;
  id: string;
  idx: number;
  visiblePx: number; // height of the block currently inside the viewport
  ratio: number;
  seenMs: number;
  viewed: boolean;
  focusMs: number; // unsent focus time
}

const SEEN_MS = 300;
const MIN_TIME_MS = 300;
const TICK_MS = 250;
const LOCALE_PREFIX = /^\/(uz|ru|en|ar)(?=\/|$)/;
const SRC_KEY = "dicta_src";

let emit: Emit | null = null;
let blocks: Block[] = [];
const byEl = new WeakMap<Element, Block>();
let pv = "";
let page = "/";
let src = "direct";
let dev = "desktop";
let maxScroll = 0;
let visibleMs = 0;
let focused: Block | null = null;
let lastTick = 0;

const uuid = (): string =>
  typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        return (c === "x" ? r : (r & 3) | 8).toString(16);
      });

function slug(s: string, max = 48): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, max)
    .replace(/_+$/g, "");
}

/** Path without the locale prefix, always with a trailing slash ("/", "/pricing/"). */
export function pagePath(pathname: string): string {
  let p = pathname.replace(LOCALE_PREFIX, "") || "/";
  if (!p.startsWith("/")) p = "/" + p;
  if (!p.endsWith("/") && !/\.[a-z0-9]+$/i.test(p)) p += "/";
  return p;
}

const REFERRERS: [RegExp, string][] = [
  [/(^|\.)google\./, "google"],
  [/(^|\.)yandex\./, "yandex"],
  [/(^|\.)ya\.ru$/, "yandex"],
  [/(^|\.)bing\.com$/, "bing"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
  [/(^|\.)instagram\.com$/, "instagram"],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, "facebook"],
  [/(^|\.)(t\.me|telegram\.org|telegram\.me)$/, "telegram"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "youtube"],
  [/(^|\.)tiktok\.com$/, "tiktok"],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, "linkedin"],
  [/(^|\.)(x\.com|twitter\.com|t\.co)$/, "x"],
];

function ownHost(host: string): boolean {
  return /(^|\.)dicta\.(uz|live)$/.test(host) || (typeof location !== "undefined" && host === location.hostname);
}

/** First-touch source of this tab's visit: utm_source, else the external referrer, else what we stored. */
export function resolveSource(search: string, referrer: string, stored: string | null): string {
  let found = "";
  try {
    const utm = new URLSearchParams(search).get("utm_source");
    if (utm) found = slug(utm, 32);
  } catch {
    /* ignore */
  }
  if (!found && referrer) {
    try {
      const host = new URL(referrer).hostname.toLowerCase().replace(/^www\./, "");
      if (host && !ownHost(host)) {
        found = REFERRERS.find(([re]) => re.test(host))?.[1] || slug(host, 32);
      }
    } catch {
      /* ignore */
    }
  }
  return found || stored || "direct";
}

function device(width: number): string {
  return width < 640 ? "mobile" : width < 1024 ? "tablet" : "desktop";
}

function blockId(el: Element, n: number): string {
  const h = el as HTMLElement;
  const d = h.dataset || {};
  if (d.fpBlock) return slug(d.fpBlock);
  if (d.sceneBlock) return slug("scene_" + d.sceneBlock);
  if (el.tagName === "HEADER") return "header";
  if (el.tagName === "FOOTER") return "footer";
  const label = el.getAttribute("aria-labelledby");
  const heading = el.querySelector("h1[id], h2[id], h3[id]")?.id || "";
  const raw =
    el.id || (label ? label.replace(/[-_]title$/, "") : "") || d.group || heading.replace(/[-_]title$/, "") || (el.querySelector("h1") ? "hero" : "");
  return slug(raw) || `section_${n}`;
}

/** Outermost sections of <main>; a section holding explicit blocks is replaced by them. */
function discover(): Element[] {
  const main = document.querySelector("main");
  if (!main) return [];
  const explicit = "[data-fp-block], [data-scene-block]";
  const out: Element[] = [];
  const header = document.querySelector("header[data-header]");
  if (header) out.push(header);
  const tops = Array.from(main.querySelectorAll("section, " + explicit)).filter(
    (el) => !el.parentElement?.closest("main section, main " + explicit.replace(", ", ", main ")),
  );
  for (const el of tops) {
    const inner = Array.from(el.querySelectorAll(explicit));
    if (inner.length) out.push(...inner);
    else out.push(el);
  }
  const footer = document.querySelector("footer");
  if (footer) out.push(footer);
  return out;
}

function setup(): void {
  const seen = new Map<string, number>();
  discover().forEach((el, i) => {
    let id = blockId(el, i);
    const k = (seen.get(id) || 0) + 1;
    seen.set(id, k);
    if (k > 1) id = `${id}_${k}`;
    const b: Block = { el, id, idx: i, visiblePx: 0, ratio: 0, seenMs: 0, viewed: false, focusMs: 0 };
    blocks.push(b);
    byEl.set(el, b);
  });
  if (!blocks.length || !("IntersectionObserver" in window)) return;
  const thresholds = Array.from({ length: 21 }, (_, i) => i / 20);
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const b = byEl.get(e.target);
        if (!b) continue;
        b.ratio = e.isIntersecting ? e.intersectionRatio : 0;
        b.visiblePx = e.isIntersecting ? e.intersectionRect.height : 0;
      }
    },
    { threshold: thresholds },
  );
  for (const b of blocks) io.observe(b.el);
}

function base(b?: Block): Params {
  const p: Params = { pv, page, src, dev };
  if (b) {
    p.block = b.id;
    p.idx = b.idx;
  }
  return p;
}

function tick(): void {
  const now = Date.now();
  const dt = Math.min(now - lastTick, 1000);
  lastTick = now;
  if (document.visibilityState !== "visible" || !emit) return;
  visibleMs += dt;
  const vh = window.innerHeight || 1;
  let best: Block | null = null;
  for (const b of blocks) {
    if (b.visiblePx <= 0) continue;
    if (b.ratio >= 0.5 || b.visiblePx >= vh * 0.5) {
      b.seenMs += dt;
      if (!b.viewed && b.seenMs >= SEEN_MS) {
        b.viewed = true;
        emit("landing_block_viewed", base(b));
      }
    }
    // The sticky header is always in view; it only gets focus when nothing else shows.
    if (b.id === "header" && best) continue;
    if (!best || b.visiblePx > best.visiblePx || best.id === "header") best = b;
  }
  if (best) {
    best.focusMs += dt;
    focused = best;
  }
}

function onScroll(): void {
  const doc = document.documentElement;
  const total = Math.max(doc.scrollHeight, 1);
  const pct = Math.round(Math.min(100, ((window.scrollY + window.innerHeight) / total) * 100));
  if (pct > maxScroll) maxScroll = pct;
}

/** Called by firstParty right before each keepalive flush (tab hidden, pagehide). */
export function flushBlocks(): void {
  try {
    if (!emit || !blocks.length) return;
    tick();
    for (const b of blocks) {
      if (b.focusMs >= MIN_TIME_MS) {
        emit("landing_block_time", base(b), { duration_ms: Math.round(b.focusMs) });
        b.focusMs = 0;
      }
    }
    const last = focused || blocks[0];
    emit(
      "landing_exit",
      { ...base(last), scroll_pct: maxScroll, seen: blocks.filter((b) => b.viewed).length },
      { duration_ms: Math.round(visibleMs) },
    );
  } catch {
    /* ignore */
  }
}

function blockOf(el: Element | null): Block | null {
  for (let cur: Element | null = el; cur; cur = cur.parentElement) {
    const b = byEl.get(cur);
    if (b) return b;
  }
  return null;
}

const STORE = /(^|\.)(apps\.apple\.com|itunes\.apple\.com|play\.google\.com)$/;

/** CTA kind of a click, or null when it is not a CTA (contract: "kind of a CTA"). */
export function ctaKind(ev: string, href: URL | null, here: URL): string | null {
  const appHost = (h: string) => /^meet\.dicta\.(uz|live)$/.test(h);
  const path = href?.pathname || "";
  if (ev === "signup_start_click" || (href && appHost(href.hostname) && path.startsWith("/sign-up"))) return "signup";
  if (ev === "login_click" || (href && appHost(href.hostname) && path.startsWith("/sign-in"))) return "login";
  if (href && STORE.test(href.hostname)) return "store";
  const same = !!href && href.hostname === here.hostname;
  const local = same ? pagePath(path) : "";
  if (ev === "download_app_clicked" || local === "/download/") return "download";
  if (local.startsWith("/pricing/")) return "pricing";
  if (ev === "contact_submitted" || (href && /^(mailto|tel):/.test(href.protocol)) || (href && /^(t\.me|telegram\.me)$/.test(href.hostname))) return "contact";
  if (href && appHost(href.hostname)) return "app";
  if (same) {
    if (href!.pathname === here.pathname) return ev ? "other" : null; // in-page anchor
    return "nav";
  }
  if (href && /^https?:$/.test(href.protocol)) return "outbound";
  return ev ? "other" : null;
}

/** Clicks that usually take the visitor off the landing at once. */
const LEAVING_KINDS = new Set(["signup", "login", "store", "download", "app"]);

/**
 * Called by firstParty's click handler. Returns the block params to merge into
 * signup_cta_tapped, and whether the click is about to take the visitor away,
 * so the caller can send the queue while the page is still alive.
 */
export function onBlockClick(target: HTMLElement): { params: Params; leaving: boolean } {
  const none = { params: {}, leaving: false };
  try {
    if (!emit) return none;
    const b = blockOf(target);
    const tagged = target.closest<HTMLElement>("[data-analytics-event]");
    const a = target.closest<HTMLAnchorElement>("a[href]");
    const ev = tagged?.dataset.analyticsEvent || "";
    let href: URL | null = null;
    if (a) {
      try {
        href = new URL(a.href, location.href);
      } catch {
        href = null;
      }
    }
    const kind = ctaKind(ev, href, new URL(location.href));
    const extra: Params = b ? { block: b.id, pv } : { pv };
    if (!kind) return { params: extra, leaving: false };
    const where = tagged?.dataset.analyticsLocation || tagged?.dataset.analyticsItem || "";
    const cta = slug(where || (href ? (href.hostname === location.hostname ? pagePath(href.pathname) : href.hostname + href.pathname) : ev)) || kind;
    emit("landing_cta_clicked", { ...base(b || undefined), block: b?.id || "none", cta, kind });
    return { params: extra, leaving: LEAVING_KINDS.has(kind) };
  } catch {
    return none;
  }
}

/** Idempotent. Started by initFirstParty on indexable landing pages. */
export function initBlocks(e: Emit): void {
  if (emit) return;
  try {
    emit = e;
    pv = uuid();
    page = pagePath(location.pathname);
    let stored: string | null = null;
    try {
      stored = sessionStorage.getItem(SRC_KEY);
    } catch {
      /* ignore */
    }
    src = resolveSource(location.search, document.referrer, stored);
    try {
      sessionStorage.setItem(SRC_KEY, src);
    } catch {
      /* ignore */
    }
    dev = device(window.innerWidth || 1024);
    setup();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    lastTick = Date.now();
    window.setInterval(tick, TICK_MS);
    document.addEventListener("visibilitychange", () => {
      // Time while hidden never counts.
      if (document.visibilityState === "visible") lastTick = Date.now();
    });
  } catch {
    /* ignore */
  }
}

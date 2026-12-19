// Landing chat widget: bubble + panel talking to /v1/support/landing (see
// docs: landing-chat contract). Vanilla DOM in a shadow root so the site's
// Tailwind never leaks in; theme colours come through the inherited CSS
// custom properties of global.css. Loaded lazily by Layout.astro after the
// page is idle, never on legal pages or the 404.
import { chatCopy, type ChatCopy } from "../../i18n/pages/chat";
import { track } from "../analytics";
import { CHAT_CSS } from "./styles";

export interface Msg {
  id: string;
  author: "user" | "agent" | "ai" | "system";
  author_name: string | null;
  author_avatar_url: string | null;
  body: string;
  created_at: string;
}
interface Agent {
  name: string;
  avatar_url: string | null;
}
type Api = (method: string, path: string, body?: Record<string, unknown>) => Promise<any>;

const API_BASE = (import.meta.env.PUBLIC_API_BASE || "https://api.dicta.uz/v1").replace(/\/$/, "") + "/support/landing";
const SITE_KEY: string = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || "";
export const TELEGRAM_URL = "https://t.me/dicta_support";
const K_TOKEN = "dicta_chat_token";
const K_PROACTIVE = "dicta_chat_proactive"; // last auto-open or close, ms
const K_ASKED = "dicta_chat_contact_asked";
const WEEK = 7 * 864e5;
const MAX = 500;

const ls = {
  get: (k: string) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string) => {
    try {
      localStorage.setItem(k, v);
    } catch {}
  },
  del: (k: string) => {
    try {
      localStorage.removeItem(k);
    } catch {}
  },
};

function h<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, ...kids: (Node | string)[]) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") el.textContent = v;
    else el.setAttribute(k, v);
  }
  el.append(...kids);
  return el;
}

const ICON_CHAT =
  '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M12 3C6.9 3 3 6.6 3 11c0 2.3 1.1 4.4 2.9 5.9L5 21l4.4-2.3c.8.2 1.7.3 2.6.3 5.1 0 9-3.6 9-8s-3.9-8-9-8Z"/></svg>';
const ICON_CLOSE =
  '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/></svg>';
const ICON_SEND =
  '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z"/></svg>';

function initials(name: string) {
  if (name === "AI") return name;
  return (name.trim().split(/\s+/).map((p) => p[0] ?? "").join("").slice(0, 2) || "D").toUpperCase();
}
function avatar(name: string | null, url: string | null, cls = "av") {
  const el = h("span", { class: cls, "aria-hidden": "true" });
  if (url) el.append(h("img", { src: url, alt: "", loading: "lazy", width: "32", height: "32" }));
  else el.textContent = initials(name || "D");
  return el;
}

/** Plays a short two-note chime through WebAudio (no file to fetch). Browsers
 *  block audio until the visitor has interacted, so callers check that first;
 *  any rejection is swallowed. */
function chime() {
  try {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return;
    const ctx: AudioContext = new AC();
    const t = ctx.currentTime;
    [880, 1320].forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = f;
      g.gain.setValueAtTime(0, t + i * 0.12);
      g.gain.linearRampToValueAtTime(0.08, t + i * 0.12 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.12 + 0.35);
      o.connect(g).connect(ctx.destination);
      o.start(t + i * 0.12);
      o.stop(t + i * 0.12 + 0.4);
    });
    ctx.resume().catch(() => {});
    setTimeout(() => ctx.close().catch(() => {}), 1200);
  } catch {}
}

function loadTurnstile(): Promise<string | null> {
  if (!SITE_KEY) return Promise.resolve(null);
  return new Promise((resolve) => {
    const done = (v: string | null) => {
      clearTimeout(timer);
      resolve(v);
    };
    const timer = setTimeout(() => done(null), 15000);
    const render = () => {
      const ts = (window as any).turnstile;
      const box = h("div", { style: "position:fixed;bottom:0;left:0;z-index:2147483646" });
      document.body.append(box);
      ts.render(box, {
        sitekey: SITE_KEY,
        action: "landing_chat",
        appearance: "interaction-only",
        callback: (tok: string) => done(tok),
        "error-callback": () => done(null),
      });
    };
    if ((window as any).turnstile) return render();
    (window as any).__dictaTs = render;
    const s = h("script", { src: "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=__dictaTs&render=explicit", async: "" });
    s.onerror = () => done(null);
    document.head.append(s);
  });
}

export async function boot() {
  if (document.getElementById("dicta-chat")) return;
  const params = new URLSearchParams(location.search);
  const mock = params.get("chatmock") === "1";
  const lang = (document.documentElement.lang || "en").slice(0, 2) as keyof typeof chatCopy;
  const c: ChatCopy = chatCopy[lang] ?? chatCopy.en;
  const mobile = () => matchMedia("(max-width: 767px), (pointer: coarse)").matches;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let api: Api;
  if (mock) {
    const { createMock } = await import("./mock");
    api = createMock();
  } else {
    api = async (method, path, body) => {
      const res = await fetch(API_BASE + path, {
        method,
        headers: { "Content-Type": "application/json", ...(token ? { "X-Guest-Token": token } : {}) },
        body: body ? JSON.stringify(body) : undefined,
      });
      if (res.status === 401 || res.status === 403) {
        token = null;
        ls.del(K_TOKEN);
      }
      if (!res.ok) throw new Error(String(res.status));
      return res.json();
    };
  }

  let token: string | null = mock ? null : ls.get(K_TOKEN);
  let started = false;
  let starting: Promise<void> | null = null;
  let isOpen = false;
  let lastId = "";
  let handed = false;
  let contactKnown = false;
  let unread = 0;
  let interacted = false;
  let agents: Agent[] = [];
  const seen = new Set<string>();
  let pollTimer = 0;

  const markInteract = () => {
    interacted = true;
    removeEventListener("pointerdown", markInteract, true);
    removeEventListener("keydown", markInteract, true);
  };
  addEventListener("pointerdown", markInteract, true);
  addEventListener("keydown", markInteract, true);

  // ---------- DOM ----------
  const host = h("div", { id: "dicta-chat" });
  const root = host.attachShadow({ mode: "open" });
  root.append(h("style", { text: CHAT_CSS }));
  if (reduced) host.classList.add("rm");

  const badge = h("span", { class: "badge", hidden: "" });
  const launcher = h("button", { class: "launcher", type: "button", "aria-label": c.open, "aria-expanded": "false", "aria-controls": "dc-panel" });
  launcher.innerHTML = ICON_CHAT;
  launcher.append(badge);

  const greetCard = h("div", { class: "greet", hidden: "", role: "status" });
  const greetBtn = h("button", { class: "greet-body", type: "button", text: c.greeting });
  const greetX = h("button", { class: "greet-x", type: "button", "aria-label": c.close });
  greetX.innerHTML = ICON_CLOSE;
  greetCard.append(greetBtn, greetX);

  const avatars = h("div", { class: "avs" });
  const personBtn = h("button", { class: "person", type: "button", text: c.person });
  const closeBtn = h("button", { class: "x", type: "button", "aria-label": c.close });
  closeBtn.innerHTML = ICON_CLOSE;
  const header = h(
    "div",
    { class: "head" },
    avatars,
    h("div", { class: "who" }, h("strong", { id: "dc-title", text: c.title }), h("span", { class: "on" }, h("i", { class: "dot", "aria-hidden": "true" }), c.online)),
    personBtn,
    closeBtn,
  );

  const list = h("div", { class: "list", role: "log", "aria-live": "polite", "aria-relevant": "additions" });
  const chips = h("div", { class: "chips", role: "group", "aria-label": c.chipsLabel });
  c.chips.forEach(([label, text], i) => {
    const b = h("button", { type: "button", class: "chip", text: label });
    b.onclick = () => (i === c.chips.length - 1 ? doHandover() : send(text));
    chips.append(b);
  });
  const typing = h("div", { class: "typing", hidden: "", text: c.typing });

  const ta = h("textarea", { rows: "1", maxlength: String(MAX), placeholder: c.placeholder, "aria-label": c.placeholder });
  const sendBtn = h("button", { class: "send", type: "submit", "aria-label": c.send });
  sendBtn.innerHTML = ICON_SEND;
  const form = h("form", { class: "compose" }, ta, sendBtn);
  const tg = h(
    "p",
    { class: "tg" },
    c.tgPrompt + " ",
    h("a", { href: TELEGRAM_URL, target: "_blank", rel: "noopener noreferrer", text: c.tgLink }),
  );
  const panel = h(
    "div",
    { class: "panel", id: "dc-panel", role: "dialog", "aria-labelledby": "dc-title", hidden: "" },
    header,
    h("div", { class: "scroll" }, list, chips, typing),
    form,
    tg,
  );
  root.append(panel, greetCard, launcher);
  document.body.append(host);

  // ---------- rendering ----------
  const scrollDown = () => {
    const s = panel.querySelector(".scroll")!;
    s.scrollTop = s.scrollHeight;
  };
  function renderAgents() {
    avatars.textContent = "";
    const shown = agents.length ? agents.slice(0, 3) : [{ name: "Dicta", avatar_url: null }];
    shown.forEach((a) => avatars.append(avatar(a.name, a.avatar_url)));
  }
  function bubble(m: Pick<Msg, "author" | "author_name" | "author_avatar_url" | "body">, id?: string) {
    if (id) {
      if (seen.has(id)) return false;
      seen.add(id);
    }
    if (m.author === "system") {
      list.append(h("p", { class: "sys", text: m.body }));
    } else if (m.author === "user") {
      list.append(h("div", { class: "row me" }, h("p", { class: "b", text: m.body })));
    } else {
      const name = m.author === "ai" ? c.ai : m.author_name || c.title;
      list.append(
        h(
          "div",
          { class: "row them" + (m.author === "ai" ? " ai" : "") },
          avatar(m.author === "ai" ? "AI" : m.author_name || "Dicta", m.author === "ai" ? null : m.author_avatar_url),
          h("div", {}, h("span", { class: "nm", text: name }), h("p", { class: "b", text: m.body })),
        ),
      );
    }
    return true;
  }
  function ingest(msgs: Msg[] = [], fromPoll = false) {
    let fresh = 0;
    for (const m of msgs) {
      if (bubble(m, m.id) && m.author !== "user") fresh++;
      if (m.author === "user") chips.hidden = true;
      lastId = m.id;
    }
    if (fresh && fromPoll && !isOpen) {
      unread += fresh;
      badge.hidden = false;
      badge.textContent = String(unread);
      launcher.setAttribute("aria-label", `${c.open} (${unread} ${c.unread})`);
      if (interacted) chime();
    }
    if (msgs.length) scrollDown();
  }
  function state(r: { handed_over?: boolean; contact_known?: boolean }) {
    if (typeof r.handed_over === "boolean") handed = r.handed_over;
    if (typeof r.contact_known === "boolean") contactKnown = r.contact_known;
  }

  // ---------- network ----------
  function start(): Promise<void> {
    if (started) return Promise.resolve();
    if (starting) return starting;
    starting = (async () => {
      const ts = token ? null : await loadTurnstile();
      const r = await api("POST", "/start", { turnstile_token: ts, lang, page_url: location.href, ...(token ? { token } : {}) });
      token = r.token;
      if (!mock && token) ls.set(K_TOKEN, token);
      agents = r.agents || [];
      renderAgents();
      state(r);
      ingest(r.messages);
      started = true;
      schedule();
    })().catch((e) => {
      starting = null;
      throw e;
    });
    return starting;
  }
  function schedule() {
    clearTimeout(pollTimer);
    if (!started || document.hidden) return;
    pollTimer = window.setTimeout(poll, isOpen ? 4000 : 30000);
  }
  async function poll() {
    try {
      const r = await api("GET", "/messages?after=" + encodeURIComponent(lastId));
      state(r);
      ingest(r.messages, true);
    } catch {}
    schedule();
  }
  document.addEventListener("visibilitychange", () => (document.hidden ? clearTimeout(pollTimer) : poll()));

  function flash(text: string) {
    list.append(h("p", { class: "sys err", text }));
    scrollDown();
  }
  async function send(text: string) {
    text = text.trim().slice(0, MAX);
    if (!text) return;
    const local = { author: "user" as const, author_name: null, author_avatar_url: null, body: text };
    chips.hidden = true;
    typing.hidden = handed;
    try {
      await start();
      const r = await api("POST", "/messages", { body: text, page_url: location.href });
      state(r);
      ingest(r.messages);
      track("chat_message", { lang, handed_over: handed });
      askContact();
    } catch {
      bubble(local);
      flash(c.error);
      ta.value = text;
    } finally {
      typing.hidden = true;
      scrollDown();
    }
  }
  async function doHandover() {
    try {
      await start();
      const r = await api("POST", "/handover", {});
      state(r);
      list.append(h("p", { class: "sys", text: c.handover }));
      chips.hidden = true;
      track("chat_handover", { lang });
      askContact();
      poll();
    } catch {
      flash(c.error);
    }
  }
  function askContact() {
    if (contactKnown || ls.get(K_ASKED) || root.querySelector(".contact")) return;
    ls.set(K_ASKED, "1");
    const input = h("input", { type: "text", inputmode: "email", autocomplete: "email", placeholder: c.contactPlaceholder, "aria-label": c.contactPlaceholder, maxlength: "120" });
    const save = h("button", { type: "submit", class: "solid", text: c.contactSave });
    const skip = h("button", { type: "button", class: "ghost", text: c.contactSkip });
    const err = h("p", { class: "cerr", role: "alert" });
    const f = h("form", { class: "contact" }, h("label", { text: c.contactAsk }), h("div", { class: "crow" }, input, save), h("div", { class: "crow2" }, err, skip));
    skip.onclick = () => f.remove();
    f.onsubmit = async (e) => {
      e.preventDefault();
      const v = input.value.trim();
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^\+?[\d\s()-]{7,20}$/.test(v);
      if (!ok) {
        err.textContent = c.contactInvalid;
        return;
      }
      try {
        await api("POST", "/contact", { contact: v });
        contactKnown = true;
        f.replaceWith(h("p", { class: "sys", text: c.contactThanks }));
      } catch {
        err.textContent = c.contactInvalid;
      }
    };
    list.append(f);
    scrollDown();
  }

  // ---------- open / close ----------
  function open(focus = true) {
    greetCard.hidden = true;
    if (isOpen) return;
    isOpen = true;
    panel.hidden = false;
    host.classList.add("open");
    launcher.setAttribute("aria-expanded", "true");
    unread = 0;
    badge.hidden = true;
    launcher.setAttribute("aria-label", c.open);
    track("chat_open", { lang, auto: !focus });
    start().catch(() => flash(c.error));
    schedule();
    scrollDown();
    if (focus) setTimeout(() => ta.focus(), 30);
  }
  function close() {
    if (!isOpen) return;
    isOpen = false;
    panel.hidden = true;
    host.classList.remove("open");
    launcher.setAttribute("aria-expanded", "false");
    ls.set(K_PROACTIVE, String(Date.now()));
    schedule();
    launcher.focus();
  }
  launcher.onclick = () => (isOpen ? close() : open());
  closeBtn.onclick = close;
  personBtn.onclick = doHandover;
  greetBtn.onclick = () => open();
  greetX.onclick = () => {
    greetCard.hidden = true;
    ls.set(K_PROACTIVE, String(Date.now()));
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    const v = ta.value;
    ta.value = "";
    send(v);
  };
  ta.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      form.requestSubmit();
    }
  });
  // Esc closes; Tab stays inside the open panel.
  root.addEventListener("keydown", (e: Event) => {
    const k = e as KeyboardEvent;
    if (k.key === "Escape" && isOpen) {
      k.preventDefault();
      close();
    } else if (k.key === "Tab" && isOpen && panel.contains(root.activeElement)) {
      const f = Array.from(panel.querySelectorAll<HTMLElement>("button:not([hidden]), a[href], textarea, input")).filter(
        (el) => el.offsetParent !== null,
      );
      const first = f[0];
      const last = f[f.length - 1];
      if (k.shiftKey && root.activeElement === first) {
        k.preventDefault();
        last.focus();
      } else if (!k.shiftKey && root.activeElement === last) {
        k.preventDefault();
        first.focus();
      }
    }
  });

  // Greeting first, from the copy (not stored on the server).
  bubble({ author: "agent", author_name: null, author_avatar_url: null, body: c.greeting });
  renderAgents();

  if (params.get("chat") === "open") open();
  else if (token) start().catch(() => {}); // resume: history + closed polling (unread badge)

  // Proactive open: once per visitor per 7 days, and never within 7 days of a close.
  const last = Number(ls.get(K_PROACTIVE) || 0);
  if (!isOpen && Date.now() - last > WEEK && !params.has("nochat")) {
    setTimeout(() => {
      if (isOpen) return;
      ls.set(K_PROACTIVE, String(Date.now()));
      if (interacted) chime();
      if (mobile()) greetCard.hidden = false;
      else open(false);
    }, mock && params.has("chatfast") ? 300 : 6000);
  }
}

// In-browser stand-in for the /support/landing API, used with ?chatmock=1 so
// the widget can be demoed and screenshotted without the backend. Loaded as
// its own chunk only in that mode.
import type { Msg } from "./widget";

const AGENTS = [
  { name: "Kamron", avatar_url: null },
  { name: "Malika", avatar_url: null },
  { name: "Aziz", avatar_url: null },
];

export function createMock() {
  const msgs: Msg[] = [];
  let id = 0;
  let handed = false;
  let contact = false;
  const add = (author: Msg["author"], body: string, name: string | null = null): Msg => {
    const m: Msg = { id: String(++id), author, author_name: name, author_avatar_url: null, body, created_at: new Date().toISOString() };
    msgs.push(m);
    return m;
  };
  const state = () => ({ handed_over: handed, contact_known: contact });
  const handover = () => {
    if (handed) return;
    handed = true;
    add("ai", "Connecting you to the team…");
    setTimeout(() => add("agent", "Hi, Kamron here. How can I help?", "Kamron"), 5000);
  };
  return async (method: string, path: string, body?: Record<string, unknown>): Promise<any> => {
    await new Promise((r) => setTimeout(r, 350));
    if (path === "/start") return { token: "mock-token", agents: AGENTS, messages: msgs.slice(), ai_enabled: true, ...state() };
    if (path.startsWith("/messages") && method === "GET") {
      const after = new URL(path, "http://x").searchParams.get("after");
      return { messages: msgs.filter((m) => !after || Number(m.id) > Number(after)), ...state() };
    }
    if (path === "/messages") {
      const text = String(body?.body ?? "");
      const out = [add("user", text)];
      if (!handed) {
        if (/person|human|odam|человек|شخص|problem|muammo|проблем|مشكلة/i.test(text)) handover();
        else
          out.push(
            add(
              "ai",
              /price|narx|цен|سعر|تكلفة|cost/i.test(text)
                ? "Dicta has a free plan with 60 minutes a month. Pro adds unlimited Notetaker and Ask AI. See /pricing for current prices."
                : "Notetaker joins your Google Meet, Zoom or Teams call, records it and sends a transcript and recap afterwards.",
            ),
          );
      }
      return { messages: out, handed_over: handed };
    }
    if (path === "/handover") {
      handover();
      return { handed_over: true };
    }
    if (path === "/contact") {
      contact = true;
      return { contact_known: true };
    }
    throw new Error("mock: unknown " + path);
  };
}

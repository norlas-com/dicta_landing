import { test } from "node:test";
import assert from "node:assert/strict";
// @ts-ignore plain JS Pages Function
import { onRequestPost } from "../../functions/api/contact.js";

const env = { CONTACT_TG_BOT_TOKEN: "test-token", CONTACT_TG_CHAT_ID: "42" };

/** Post a JSON lead through the handler; returns the Telegram text sent (or null). */
async function submit(payload: Record<string, unknown>): Promise<{ status: number; text: string | null }> {
  const realFetch = globalThis.fetch;
  let text: string | null = null;
  globalThis.fetch = (async (_url: unknown, init: { body: string }) => {
    text = JSON.parse(init.body).text;
    return new Response("{}", { status: 200 });
  }) as typeof fetch;
  try {
    const request = new Request("https://dicta.uz/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json", referer: "https://dicta.uz/contact-sales/" },
      body: JSON.stringify({ site: "uz", locale: "uz", ts: Date.now() - 10_000, ...payload }),
    });
    const res = await onRequestPost({ request, env });
    return { status: res.status, text };
  } finally {
    globalThis.fetch = realFetch;
  }
}

test("existing payload (no new fields) keeps today's exact message", async () => {
  const r = await submit({ name: "Ali", phone: "+998 90 123 45 67", email: "a@b.co", company: "Acme", message: "Hi" });
  assert.equal(r.status, 200);
  assert.equal(
    r.text,
    [
      "New Dicta lead",
      "Site: uz (dicta.uz)",
      "Locale: uz",
      "Page: /contact-sales/",
      "",
      "Name: Ali",
      "Phone: +998 90 123 45 67",
      "Email: a@b.co",
      "Company: Acme",
      "Message: Hi",
    ].join("\n"),
  );
});

test("company size and interest add lines only when present", async () => {
  const r = await submit({ email: "a@b.co", company_size: "51-200", interest: "webinars" });
  assert.match(r.text!, /\nCompany: -\nCompany size: 51-200\nInterest: webinars\nMessage: -$/);
  const plain = await submit({ email: "a@b.co" });
  assert.doesNotMatch(plain.text!, /Company size|Interest/);
});

test("company size outside the five values is dropped", async () => {
  for (const size of ["1-10", "11-50", "51-200", "201-1000", "1000+"]) {
    const r = await submit({ email: "a@b.co", company_size: size });
    assert.match(r.text!, new RegExp(`Company size: ${size.replace("+", "\\+")}\\n`));
  }
  for (const bad of ["5", "1-10 ", "huge", "1000", ""]) {
    const r = await submit({ email: "a@b.co", company_size: bad });
    assert.equal(r.status, 200);
    if (bad.trim() !== "1-10") assert.doesNotMatch(r.text!, /Company size/);
  }
});

test("interest is capped at 60 characters", async () => {
  const r = await submit({ email: "a@b.co", interest: "x".repeat(200) });
  assert.match(r.text!, new RegExp(`Interest: ${"x".repeat(60)}\\n`));
  assert.doesNotMatch(r.text!, /x{61}/);
});

test("no-JS post from the sales page redirects back to its thank-you anchor", async () => {
  const post = (fields: Record<string, string>) =>
    onRequestPost({
      request: new Request("https://dicta.live/api/contact", {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ site: "global", email: "a@b.co", ...fields }).toString(),
      }),
      env,
    });
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async () => new Response("{}", { status: 200 })) as typeof fetch;
  try {
    assert.equal((await post({ locale: "ar", form: "sales" })).headers.get("location"), "/ar/contact-sales/#contact-sent");
    assert.equal((await post({ locale: "en", form: "sales" })).headers.get("location"), "/contact-sales/#contact-sent");
    assert.equal((await post({ locale: "ar" })).headers.get("location"), "/ar/#contact-sent");
  } finally {
    globalThis.fetch = realFetch;
  }
});

test("contact field: an @ is an email, anything else a phone", async () => {
  const e = await submit({ contact: "name@x.com", interest: "other" });
  assert.equal(e.status, 200);
  assert.match(e.text!, /\nPhone: -\nEmail: name@x\.com\n/);
  assert.match(e.text!, /Interest: other\n/);
  const p = await submit({ contact: " +998 90 123 45 67 " });
  assert.equal(p.status, 200);
  assert.match(p.text!, /\nPhone: \+998 90 123 45 67\nEmail: -\n/);
});

test("contact field is validated like phone/email; one way to reach is required", async () => {
  assert.equal((await submit({ contact: "abc" })).status, 400);
  assert.equal((await submit({ contact: "123" })).status, 400);
  assert.equal((await submit({ contact: "a@b" })).status, 400);
  assert.equal((await submit({ name: "Ali" })).status, 400);
  assert.equal((await submit({ contact: "   " })).status, 400);
});

test("no-JS form post with the contact field delivers and redirects", async () => {
  const realFetch = globalThis.fetch;
  let text = "";
  globalThis.fetch = (async (_u: unknown, init: { body: string }) => {
    text = JSON.parse(init.body).text;
    return new Response("{}", { status: 200 });
  }) as typeof fetch;
  try {
    const res = await onRequestPost({
      request: new Request("https://dicta.live/api/contact", {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ site: "global", locale: "ar", form: "sales", contact: "+971 50 123 4567", interest: "webinars", company_size: "11-50" }).toString(),
      }),
      env,
    });
    assert.equal(res.status, 303);
    assert.equal(res.headers.get("location"), "/ar/contact-sales/#contact-sent");
    assert.match(text, /Phone: \+971 50 123 4567/);
    assert.match(text, /Company size: 11-50\nInterest: webinars/);
  } finally {
    globalThis.fetch = realFetch;
  }
});

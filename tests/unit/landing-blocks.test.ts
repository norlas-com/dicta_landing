import { test } from "node:test";
import assert from "node:assert/strict";
import { ctaKind, pagePath, resolveSource } from "../../src/lib/landingBlocks.ts";

test("pagePath strips the locale prefix and keeps a trailing slash", () => {
  assert.equal(pagePath("/"), "/");
  assert.equal(pagePath("/en/"), "/");
  assert.equal(pagePath("/en"), "/");
  assert.equal(pagePath("/ru/pricing/"), "/pricing/");
  assert.equal(pagePath("/pricing"), "/pricing/");
  assert.equal(pagePath("/blog/ma-ruzani-yozib-olish-konspekt/"), "/blog/ma-ruzani-yozib-olish-konspekt/");
  assert.equal(pagePath("/english-guide/"), "/english-guide/");
  assert.equal(pagePath("/llms.txt"), "/llms.txt");
});

test("resolveSource: utm first, then a known referrer, then stored, then direct", () => {
  assert.equal(resolveSource("?utm_source=Instagram_Ads", "https://www.google.com/", null), "instagram_ads");
  assert.equal(resolveSource("", "https://www.google.com/search?q=x", null), "google");
  assert.equal(resolveSource("", "https://yandex.uz/", null), "yandex");
  assert.equal(resolveSource("", "https://l.instagram.com/", null), "instagram");
  assert.equal(resolveSource("", "https://t.me/dicta_uz", null), "telegram");
  assert.equal(resolveSource("", "https://lm.facebook.com/", null), "facebook");
  assert.equal(resolveSource("", "https://some-blog.example.org/post", null), "some_blog_example_org");
  // Internal navigation keeps the tab's first-touch source.
  assert.equal(resolveSource("", "https://dicta.uz/pricing/", "instagram"), "instagram");
  assert.equal(resolveSource("", "https://meet.dicta.uz/", null), "direct");
  assert.equal(resolveSource("", "", null), "direct");
});

const here = new URL("https://dicta.uz/");
const u = (s: string) => new URL(s, here);

test("ctaKind classifies sign-up, store, download and navigation clicks", () => {
  assert.equal(ctaKind("", u("https://meet.dicta.uz/sign-up?x=1"), here), "signup");
  assert.equal(ctaKind("signup_start_click", null, here), "signup");
  assert.equal(ctaKind("", u("https://meet.dicta.uz/sign-in"), here), "login");
  assert.equal(ctaKind("", u("https://apps.apple.com/app/id1"), here), "store");
  assert.equal(ctaKind("", u("https://play.google.com/store/apps/details?id=uz.dicta"), here), "store");
  assert.equal(ctaKind("", u("/download/"), here), "download");
  assert.equal(ctaKind("", u("/en/download/"), here), "download");
  assert.equal(ctaKind("", u("/pricing/"), here), "pricing");
  assert.equal(ctaKind("", u("mailto:info@dicta.uz"), here), "contact");
  assert.equal(ctaKind("", u("https://t.me/dicta_support"), here), "contact");
  assert.equal(ctaKind("", u("https://meet.dicta.uz/"), here), "app");
  assert.equal(ctaKind("cta_clicked", u("/use-cases/offline-meetings/"), here), "nav");
  assert.equal(ctaKind("", u("https://github.com/x"), here), "outbound");
});

test("ctaKind ignores in-page anchors unless tagged", () => {
  assert.equal(ctaKind("", u("/#pricing"), here), null);
  assert.equal(ctaKind("faq_opened", u("/#faq"), here), "other");
  assert.equal(ctaKind("", null, here), null);
});

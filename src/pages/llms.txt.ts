// /llms.txt — a plain-text map of the site for LLM crawlers (llmstxt.org).
//
// Generated per build so each domain lists its own absolute URLs and only the
// locales and pages that site actually ships; dicta.uz and dicta.live differ in
// both. English on purpose: it is the one language both sites carry.

import type { APIRoute } from "astro";
import { SITE } from "../../site.config.mjs";
import { LOCALES, type Locale } from "../i18n/locales";
import { t, localePath, APP_URL } from "../i18n/utils";
import { fetchCatalog } from "../lib/catalog";
import { PRODUCTS, productRoute } from "../lib/products";
import { NAV } from "../i18n/pages/nav";
import { USE_CASE_SLUGS, USE_CASES, UI as USE_CASES_UI } from "../i18n/pages/use-cases";
import { HOME_META } from "../i18n/pages/home-meta";
import { productsIndex } from "../i18n/pages/products/products-index";
import { pricingPage } from "../i18n/pages/pricing";
import { contactSalesPage } from "../i18n/pages/contact-sales";
import { enterprisePage } from "../i18n/pages/enterprise";
import { securityPage } from "../i18n/pages/security";
import { aboutPage } from "../i18n/pages/about";
import { comparePages } from "../i18n/pages/compare";
import { whatsNewPage } from "../i18n/pages/whats-new";
import { developersPage } from "../i18n/pages/developers";
import { blogCopy } from "../i18n/pages/blog";
import { helpPage } from "../i18n/pages/help";

const LANGUAGE_NAME: Record<Locale, string> = {
  uz: "Uzbek",
  ru: "Russian",
  en: "English",
  ar: "Arabic",
};

export const GET: APIRoute = async () => {
  const d = t("en");
  const nav = NAV.en;
  const catalog = await fetchCatalog();
  const abs = (path: string, locale: Locale) => new URL(localePath(path, locale), SITE.url).toString();
  const locales = LOCALES as readonly Locale[];

  const lines: string[] = [
    "# Dicta",
    "",
    `> ${d.home.hero.titlePre} ${d.home.hero.titleAccent} ${d.home.hero.sub}`,
    "",
    "Dicta is an AI meeting assistant built in Uzbekistan. Every path ends in a recording, a transcript with speakers, and an AI summary (topics, key decisions, action items with owners).",
    "",
    "## What Dicta does",
    "",
    "- Online meetings: Dicta's own meeting room in the browser and the apps. Instant or scheduled meetings, join by meeting code.",
    "- Meeting bot (notetaker): send a bot into Zoom, Google Meet or Microsoft Teams to record and transcribe.",
    "- Offline meetings: record an in-person meeting on a phone; speaker diarization tells the voices apart.",
    "- Round table: one room, many phones. Each person records on their own phone and Dicta merges the tracks.",
    "- Upload recordings: upload an audio or video file to get a transcript and summary.",
    "- Desktop app (macOS and Windows): records meetings on the computer automatically.",
    "- Webinars: 50 to 500 seats, more on request.",
    "- AI chat: ask questions across your past meetings.",
    "- Tasks and follow-ups: action items extracted from meetings, sent to Hisobot, Trello, Jira, ClickUp or Asana, by hand or automatically; recaps can be delivered through Telegram.",
    "- Languages: Uzbek, Russian, English and Arabic.",
    "- Apps: web, iOS, Android and desktop.",
    "",
    "## Products",
    "",
    ...PRODUCTS.map((p) => `- [${nav.items[p.key].name}](${abs(productRoute(p.key), "en")}): ${nav.items[p.key].line}`),
    "",
    "## Solutions",
    "",
    `- [All solutions](${abs("/solutions", "en")}): ${USE_CASES_UI.en.indexMeta}`,
    ...USE_CASE_SLUGS.map((s) => `- [${nav.solutionNames[s]}](${abs(`/solutions/${s}`, "en")}): ${USE_CASES[s].en.meta}`),
    "",
    "## Main pages",
    "",
    ...locales.map((l) => `- [Home (${LANGUAGE_NAME[l]})](${abs("/", l)}): ${HOME_META[l].description}`),
    `- [All products](${abs("/products", "en")}): ${productsIndex.en.metaDesc}`,
    `- [Pricing](${abs("/pricing", "en")}): ${pricingPage.en.metaDescription}`,
    `- [Download](${abs("/download", "en")}): ${d.download.sub}`,
    `- [Contact sales](${abs("/contact-sales", "en")}): ${contactSalesPage.en.metaDescription}`,
    `- [Enterprise](${abs("/enterprise", "en")}): ${enterprisePage.en.metaDescription}`,
    `- [Security](${abs("/security", "en")}): ${securityPage.en.metaDescription}`,
    `- [About](${abs("/about", "en")}): ${aboutPage.en.metaDescription}`,
    `- [Compare](${abs("/compare", "en")}): ${comparePages.en.index.metaDescription}`,
    `- [What's new](${abs("/whats-new", "en")}): ${whatsNewPage.en.metaDescription}`,
    `- [Developers](${abs("/developers", "en")}): ${developersPage.en.metaDescription}`,
    `- [Blog](${abs("/blog", "en")}): ${blogCopy.en.indexDescription}`,
    "",
    "## Help",
    "",
    ...locales.map((l) => `- [Help (${LANGUAGE_NAME[l]})](${abs("/help", l)}): ${helpPage[l].metaDescription}`),
    "",
    "## Legal",
    "",
    `- [Privacy Policy](${abs("/privacy", "en")}): how Dicta collects, uses and stores personal data, and your rights over it.`,
    `- [Terms of Service](${abs("/terms", "en")}): the terms for using Dicta and its free and paid plans.`,
    ...(SITE.publicOffer
      ? [`- [Public Offer](${abs("/offer", "en")}): the public offer agreement for buying Dicta plans in Uzbekistan.`]
      : []),
    "",
    "## Product",
    "",
    `- [Dicta app](${APP_URL}): sign in or create an account`,
    `- [Sign up](${APP_URL}/sign-up): create a free account`,
    `- [Sign in](${APP_URL}/sign-in): open your meetings`,
  ];

  lines.push("", "## Site", "", `- [Sitemap](${SITE.url}/sitemap.xml): every indexable page of this site, with its last content date.`);

  if (catalog) {
    lines.push("", "## Plans", "");
    for (const plan of catalog.plans) {
      lines.push(`- ${plan.name}: ${plan.minutes} minutes per month, ${plan.storage_gb} GB storage`);
    }
  }

  return new Response(lines.join("\n") + "\n", {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
};

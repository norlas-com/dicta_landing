// Which blog posts each feature and use-case page links to ("Related reading").
// Posts are named by translationKey, so one entry covers every language the
// post exists in; a locale without the post (or without any posts, like ar)
// simply shows fewer links or no block. Every post is linked from at least two
// pages, and every page links to 3 posts.

import type { Locale } from "../i18n/locales";
import type { FeatureSlug } from "../i18n/pages/features-types";
import type { UseCaseSlug } from "../i18n/pages/use-cases";

export type ReadingKey =
  | "comparison"
  | "lectures"
  | "meeting-minutes"
  | "effective-meeting"
  | "zoom-meet-bot"
  | "botless-desktop-recording"
  | "zoom-alternative"
  | "what-is-a-webinar"
  | "mcp-explained"
  | "founder-workday";

export const FEATURE_READING: Record<FeatureSlug, ReadingKey[]> = {
  transcription: ["comparison", "lectures", "meeting-minutes"],
  "ai-summary": ["meeting-minutes", "comparison", "effective-meeting"],
  "notetaker-bot": ["zoom-meet-bot", "botless-desktop-recording", "zoom-alternative"],
  "meeting-room": ["zoom-alternative", "what-is-a-webinar", "zoom-meet-bot"],
  "offline-recording": ["meeting-minutes", "lectures", "effective-meeting"],
  upload: ["lectures", "comparison", "meeting-minutes"],
  "desktop-app": ["botless-desktop-recording", "zoom-meet-bot", "zoom-alternative"],
  webinars: ["what-is-a-webinar", "zoom-alternative", "effective-meeting"],
  "ai-chat": ["mcp-explained", "founder-workday", "meeting-minutes"],
  "tasks-integrations": ["effective-meeting", "mcp-explained", "meeting-minutes"],
};

export const USE_CASE_READING: Record<UseCaseSlug, ReadingKey[]> = {
  "offline-meetings": ["meeting-minutes", "effective-meeting", "founder-workday"],
  "round-table": ["effective-meeting", "meeting-minutes", "founder-workday"],
  "online-meetings": ["zoom-meet-bot", "zoom-alternative", "botless-desktop-recording"],
  "meeting-bot": ["zoom-meet-bot", "botless-desktop-recording", "zoom-alternative"],
  "sales-calls": ["botless-desktop-recording", "comparison", "founder-workday"],
  "hr-interviews": ["meeting-minutes", "comparison", "effective-meeting"],
  education: ["lectures", "what-is-a-webinar", "comparison"],
  government: ["meeting-minutes", "effective-meeting", "comparison"],
};

export const READING_COPY: Record<Locale, { title: string; all: string }> = {
  uz: { title: "Oʻqish uchun maqolalar", all: "Blogdagi barcha maqolalar" },
  ru: { title: "Читайте по теме", all: "Все статьи блога" },
  en: { title: "Related reading", all: "All blog articles" },
  ar: { title: "قراءات ذات صلة", all: "كل مقالات المدونة" },
};

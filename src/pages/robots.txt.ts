// /robots.txt, generated per site so the Sitemap line points at the host the
// build is served from (a static file would say dicta.uz on dicta.live too).
//
// Everything is crawlable. AI crawlers (search, assistants and training) get
// their own explicit groups so the welcome is unambiguous to each of them.
import type { APIRoute } from "astro";
import { SITE } from "../../site.config.mjs";

const AI_CRAWLERS = [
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

const body = [
  "User-agent: *",
  "Allow: /",
  "",
  ...AI_CRAWLERS.flatMap((bot) => [`User-agent: ${bot}`, "Allow: /", ""]),
  `# A plain-text map of the site for language models: ${SITE.url}/llms.txt`,
  `Sitemap: ${SITE.url}/sitemap.xml`,
  "",
].join("\n");

export const GET: APIRoute = () =>
  new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });

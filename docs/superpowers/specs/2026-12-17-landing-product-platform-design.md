# Landing redesign: Dicta as a product platform (Zoom-style)

Date: 2026-12-17 · Status: draft for approval · Repo: `landing_web` (dicta.uz + dicta.live, Astro 5 + Tailwind 3)
Supersedes the look of `2026-11-27-landing-meeting-redesign-design.md` ("the page is a meeting").

## 1. Why

The PM says the site doesn't read as professional. Measured against zoom.com, five things stand out:

1. **The concept gets in the way.** The header shows a "REC 00:06" visit clock, the footer says "1 page · 00:05", and the hero is a drawn mock call. Anyone who doesn't know the idea sees a timer beside "Login" and assumes it's a bug.
2. **There are no products.** Zoom's first screen lists what it sells (Meetings, My Notes, ZoomMate, Phone, Webinars), each with its own card and page. Dicta tells one long story in which every product blurs into the next.
3. **The navigation is flat and has no sales path.** There's no Products menu, no Contact sales, no Enterprise or Security page.
4. **The visuals are drawings, not the product.** Zoom shows real UI on every card.
5. **There's very little trust.** No logos, no testimonials, no security page. The main proof is a small-number stats sentence, which makes Dicta look smaller to a corporate buyer.

The goal is a site that reads like a serious, established product company: the shape of Zoom, in Dicta's own brand.

## 2. Decisions from Bekhruz (2026-12-17)

- **Every product is live and gets its own card and page.** That includes Webinars, Live translation, the Dictation keyboard and the Apple Watch app.
- **Premier goes back on the site, small.** It sits in a logo strip as one name among others and is never the hero or a featured story.
- **Testimonials:** Bekhruz will send 3–4 real client quotes, each with a name, avatar and message. Until then the testimonial section is built with an empty data file and **does not render**. Quotes are never invented. Ask Bekhruz for them once the rest is done.
- **Look:** professional and serious like Zoom, not fancy. No gimmicks.
- **Every menu item opens its own custom page** (canvas comment, 2026-12-17). Each page is unique and professional, partly for SEO: no page is a clone of another with the words swapped. See §8.

## 3. Goals, non-goals, anti-goals

**Goals**
- A Zoom-like information architecture: Products / AI / Solutions / Pricing / Resources, with a **Contact sales** path.
- A product-led homepage: centred hero, a row of product cards with real screenshots, proof, and the language edge.
- One reusable **product page template**, filled in for every product.
- Real, fresh screenshots of web, mobile and desktop in Uzbek (plus Russian and English where a locale needs them).
- Remove every "page is a meeting" device.

**Non-goals**
- Changes to the app itself, pricing, plans, or the sign-up flow.
- A new framework or CMS.
- New blog content.

**Anti-goals (a failure even if it "works")**
- **SEO regression.** Every existing indexed URL must still answer: with its page, or a 301 to its successor. No lost titles or H1s without an entry in `scripts/seo/allow.json`. No worse LCP or CLS than today.
- **Invented proof.** Fake logos, fake testimonials, made-up ratings, or "trusted by thousands" claims the numbers don't support.
- **A Zoom clone.** We take the structure, not Zoom's blue, logo, wording or imagery.
- Premier made prominent.
- Broken RTL Arabic on dicta.live.
- Analytics events renamed or dropped (`data-analytics-*`, GA4, Metrica, Amplitude, Meta Pixel).

## 4. Constraints

- Two builds from one repo (`PUBLIC_SITE_ID=uz|global`): dicta.uz ships uz/ru/en and dicta.live ships en/ar/ru. Arabic is RTL.
- Copy lives in `src/i18n/` (`ui.ts`, `pages/*.ts`, `nav-extra.ts`). New copy goes there for every shipped locale. The uz copy needs a native read before release.
- SEO gate: `npm run seo:check` against `seo-baseline/*.json`. Intended removals get listed in `allow.json`. Changed URLs get 301s in `public/_redirects`, plus new sitemap entries.
- Static site on Cloudflare Pages. `lib/stats.ts` and `lib/catalog.ts` stay baked at build time.
- House rules: white text on saturated fills; OKLCH tokens with no pure black or white; 4.5:1 body contrast; visible focus; `prefers-reduced-motion` respected; no em dashes in UI copy.
- `dicta_landing` is a **public** repo. No infra details, IPs or ops docs.
- CI runs `astro check`. Use no `dir` attribute on `<svg>`.

## 5. Approaches considered

| | Approach | Trade-off |
|---|---|---|
| **A (chosen)** | Restructure and restyle inside the existing Astro site: new nav, homepage, product template, solutions, enterprise/security, contact sales | Keeps i18n, both sites, SEO equity and analytics. The most work, but it's the only option that delivers "split products". |
| B | Homepage-only refresh | Fast, but the products stay blended and the menu stays flat. Doesn't answer the PM. |
| C | Rebuild in another framework | No benefit. Throws away i18n, the SEO gate, analytics wiring and two-site builds. |

Bekhruz accepted A ("your suggestion was fine").

## 6. Information architecture

### Products (11 cards), grouped like Zoom's Products menu

| Group | Product | One-line promise | Route (new) | Replaces |
|---|---|---|---|---|
| Meet | **Dicta Meetings** | Video meetings in the browser or app, with notes built in | `/products/meetings/` | `/features/meeting-room/` |
| Meet | **Webinars** | Up to large audiences, with registration, Q&A and polls | `/products/webinars/` | `/features/webinars/` |
| Meet | **Live translation** | Translated subtitles and dubbed voice during the meeting | `/products/live-translation/` | new |
| Capture | **Notetaker** | A bot that joins Zoom, Google Meet and Teams | `/products/notetaker/` | `/features/notetaker-bot/` |
| Capture | **Recorder** | Phone on the table for in-person meetings, plus Round table | `/products/recorder/` | `/features/offline-recording/` |
| Capture | **Transcribe** | Upload audio or video and get text and a summary | `/products/transcribe/` | `/features/upload/` |
| Capture | **Dictation keyboard** | Speak instead of typing, in any app on iOS and Android | `/products/keyboard/` | new |
| AI | **Dicta AI** | Summaries, decisions, tasks, and Ask across all meetings | `/ai/` overview + `/ai/summaries/`, `/ai/tasks/`, `/ai/ask/` (§8) | `/features/ai-summary/` → `/ai/summaries/`, `/features/ai-chat/` → `/ai/ask/` |
| Platform | **Apps** | Web, iOS, Android, macOS, Windows, Apple Watch | `/products/apps/` (`/download/` stays as the plain download page) | `/features/desktop-app/` |
| Platform | **Integrations & API** | Trello, Hisobot and more, plus the developer API | `/products/integrations/` | `/features/tasks-integrations/`, links to `/developers/` |

`/features/transcription/` folds into **Transcribe** and **Dicta AI** (speakers, languages). The `/features/` index becomes a 301 to `/products/`. Exact slug mapping is in §11.

**The builder must confirm each product's facts against the app before writing copy:** limits, platforms, plan locks (e.g. live translation and webinars are paid). Copy states only what the product does today.

### Top navigation (desktop)

`Logo · Products ▾ · AI ▾ · Solutions ▾ · Pricing · Resources ▾` … `Search? (no) · Language · Sign in · Contact sales · Start free`

- **Products ▾** is a mega menu with the groups on the left and products on the right (Zoom's layout), plus a footer row: "Download apps" and "Contact sales".
- **AI ▾** covers Dicta AI's features: Summaries, Ask Dicta, Tasks, Languages.
- **Solutions ▾** has *By team* (Sales, HR, Education, Government, plus the existing use cases) and *By size* (Individuals, Teams, Enterprise).
- **Resources ▾** holds Blog, Help/FAQ, Developers and Security.
- **Mobile:** the existing full-height `<dialog>` menu, with accordions per group.
- The theme toggle moves to the footer. The REC pill is removed.

### New pages

- `/products/` index (every product, grouped) and the 10 product pages
- `/solutions/` index, which reuses the use-case content. `/use-cases/*` 301s to `/solutions/*`.
- `/enterprise/`: what bigger organisations get (SSO if it exists, dedicated support, custom minutes, on-premise if offered: **confirm with Bekhruz before claiming anything**)
- `/security/`: data storage, encryption, access control, retention, IT Park residency. Facts only.
- `/contact-sales/`: the existing contact form (moved off the homepage), with company size and interest fields

## 7. Homepage, top to bottom

1. **Announcement bar** (dismissible): one current item, for example "New: live translation in meetings".
2. **Hero:** centred serif headline, one-line sub, **Start free** (primary) and **Contact sales** (secondary). Working headline: "Every meeting, written down." (to be finalised in the copy pass).
3. **Product rail:** a horizontally scrolling row of tall cards, one per product. Each card has the product name with an icon, a real UI crop, and a link to its page. Native scroll-snap with arrow buttons. This is the page's signature, like Zoom's.
4. **Logo strip:** "Teams that run on Dicta". Premier is one logo among others, at the same size and in grey. Show only logos we have permission for. If Premier is the only one, the strip becomes a quiet line of named sectors rather than one lonely logo; the builder raises this with Bekhruz.
5. **Featured product:** Dicta AI, with a large real recap screenshot and 3 short points.
6. **"One platform" tabs** (Zoom's pattern): tabs for Sales, HR, Education, Government. Each tab has 3–4 bullets on the left and a real screenshot on the right.
7. **Language section:** Uzbek, Russian and English, even mixed in one sentence. Dicta's real edge over Zoom, kept and made calmer.
8. **Testimonials:** 3–4 cards with avatar, name, role, company and quote. **Data from Bekhruz. The section is hidden while the data is empty.**
9. **Security band:** 3–4 facts with a link to `/security/`.
10. **Apps band:** platform icons and store badges.
11. **Final CTA band:** "Start free" and "Contact sales".
12. **Footer:** a column per product group, plus Company, Resources, Legal, language and theme.

**Removed from the homepage:** the pricing table (now a link to `/pricing/`), the contact form (moved to `/contact-sales/`), the stats sentence (the numbers are too small to help; `/v1/public/stats` stays available for later), the meeting room and notes scenes, the visit clock, and the closing room.

## 8. One custom page per menu item

Every item in the Products and AI menus opens **its own page with its own URL**. That is 14 pages, plus the `/ai/` overview:

| Menu | Pages |
|---|---|
| Meet | `/products/meetings/`, `/products/webinars/`, `/products/live-translation/` |
| Capture | `/products/notetaker/`, `/products/recorder/`, `/products/transcribe/`, `/products/dictation-keyboard/` |
| AI | `/ai/` (overview), `/ai/summaries/`, `/ai/tasks/`, `/ai/ask/` |
| Platform | `/products/apps/`, `/products/apple-watch/`, `/products/integrations/` (links on to `/developers/`) |

This replaces two earlier calls. Apps now gets `/products/apps/`, and `/download/` stays as the plain download page that it links to. Apple Watch gets its own page instead of an anchor.

**Unique, not cloned.** The pages share only the shell: header, breadcrumb, FAQ block, related products, final CTA and footer. Everything between the hero and the FAQ is composed per page from a kit of section components (feature row, steps, benefit grid, screenshot stage, comparison), plus **one signature section that only that page has**:

| Page | Signature section |
|---|---|
| Meetings | The room in a call, with notes being written beside it |
| Webinars | The stage with Q&A, polls and attendee count |
| Live translation | One speaker, subtitles switching between uz, ru and en |
| Notetaker | The send-the-bot flow: link, bot joins, results |
| Recorder | Round table: several phones merged into one set of minutes (mockup artboard) |
| Transcribe | File upload to transcript with speakers, file types and size limits |
| Dictation keyboard | Typing vs speaking the same message, inside a messenger |
| Summaries | An hour of transcript collapsing into one page |
| Decisions and tasks | Tasks with owners going to Trello or Hisobot |
| Ask Dicta | A question and an answer that cites its meeting and timestamp |
| Apps | The device line-up with store and desktop downloads |
| Apple Watch | Wrist controls and the phone hand-off |
| Integrations and API | The integration list plus a short API code sample |

Hero layouts vary too: centred over a screenshot stage (Notetaker), split on a dark band (Recorder), and so on. That way two adjacent pages never look like the same template.

**SEO per page:**
- a unique `<title>` (≤60 characters), meta description (≤155), H1 and intro
- at least about 400 words of copy written for that page's search intent
- its own screenshots, with descriptive alt text
- its own 3–5 question FAQ with FAQPage JSON-LD, plus `SoftwareApplication` or `Product` JSON-LD
- breadcrumbs with BreadcrumbList JSON-LD
- internal links to 2–3 related pages and the matching Solutions pages

No sentence is copied between pages. Existing feature-page copy and FAQs are reused on the page that inherits that URL, so we keep the SEO text that already ranks. Content lives in `src/i18n/pages/products/<slug>.ts` per page.

## 8a. Full page list (every page on the site)

Mockup screens exist for the pages marked ★. Everything else follows those patterns.

| Area | Pages | Status |
|---|---|---|
| Home | `/` ★ | redesign |
| Products | `/products/` index, 13 product pages (§8) ★ Notetaker, ★ Recorder | new; old `/features/*` 301 here |
| AI | `/ai/`, `/ai/summaries/`, `/ai/tasks/`, `/ai/ask/` | new |
| Solutions | `/solutions/` index + the 8 existing use-case slugs | moved from `/use-cases/*` (301) |
| Pricing | `/pricing/` ★ | redesign: so'm/USD switch, plan cards, compare table, minute packs, pricing FAQ |
| Sales | `/contact-sales/` ★, `/enterprise/` | new |
| Trust | `/security/`, `/about/` | new |
| Compare | `/compare/zoom/`, `/compare/aisha-ai/` | new: side-by-side tables, built from the existing comparison posts, which stay and link to them |
| Blog | `/blog/` ★, 3 topic pages, every post ★ | redesign only; all 35 posts and URLs kept |
| Help | `/help/` (today's `/faq/`, 301) | rebuilt with categories: account, billing, recording, privacy |
| What's new | `/whats-new/` | new: release list, reusing the app's release notes |
| Apps | `/products/apps/`, `/download/` | `/download/` stays as the plain download page |
| Developers | `/developers/` | restyle |
| Legal | `/privacy/`, `/terms/`, `/offer/`, `/delete-account/`, 404 | new header, footer and type only |
| Later | `/customers/` | only once real testimonials and stories exist |

**Not built now:** careers, newsroom, partners. Empty pages look worse than no pages.

**Blog details (★ screens):**
- **Index:** a featured latest post, topic tabs (All, Guides, Comparisons, Education) and a 3-column card grid with covers.
- **Post:**
  - breadcrumb with topic, a serif reading column of about 700px, a cover at 21:9, and author, date and reading time
  - a sticky table of contents on the left and a sticky "Start free" card on the right (both hidden below 1000px)
  - **one product box inside the article**, chosen by the post's tags (e.g. a Zoom-recording post shows Notetaker, a lectures post shows Recorder)
  - "Keep reading" with 3 related posts, and a final CTA
- Post frontmatter gains an optional `product:` key to pick the product box; when it's missing, the mapping comes from `topic` and `tags`.

## 9. Visual direction: "serious product"

- **Keep the brand tokens** (indigo accent, Inter UI) but drop the paper-warm feel, which reads as editorial. Use a cooler near-white ground and pure surfaces for screenshots.
- **Large real UI** carries the page. Screenshots sit in thin-bordered frames with a soft single shadow, never tilted, never floating stickers.
- **One accent colour.** Indigo for CTAs and links, and the dark ink band used sparingly: the final CTA, the security band, and at most one more. No gradients, no glass, no neon.
- **Type:** all sans-serif (Bekhruz 2026-12-17: the serif read as unprofessional). Headings use **Inter Tight** 600 with slight negative tracking; body and UI use **Inter**; blog articles use Inter at 18px. Both are self-hosted via `@fontsource` and cover Latin and Cyrillic. Literata survives only in the "Dicta" wordmark, pending Bekhruz's call. Tight scale steps ≥1.25.
- **Motion:** almost none. Menus fade or slide in 150–200 ms, the rail scrolls natively, and there are no scroll reveals that hide content.
- **Icons:** one consistent line icon set (e.g. Lucide, inlined SVG), one per product, used in the menu, cards and pages.
- **Light by default.** The existing dark theme is kept and checked.

## 10. Assets

- **Fresh screenshots.** Re-seed the demo workspace "Navoiy Logistics" locally (see the web local-verification notes) and capture at 2× with Playwright: meetings list, room in call, recap (summary, decisions, tasks), transcript with speakers, Ask, webinar, live translation subtitles, notetaker status, upload progress, mobile recorder, Round table, keyboard, desktop app, Apple Watch. Crop the sidebar where it adds nothing. Save as WebP with explicit sizes for CLS. Today's October shots are out of date (folders, notetaker status, mini player).
- Pull **Premier's logo** from git history (`public/customers/premier.png`, deleted in 4a75e90). Convert it to monochrome and size it like the others.
- **Testimonial avatars** come from Bekhruz with the quotes.

## 11. SEO and URL plan

- 301s in `public/_redirects` for every old feature or use-case URL in every locale prefix (`/`, `/ru/`, `/en/`, `/ar/`): `/features/` → `/products/`, each `/features/<slug>/` → its product per the §6 table, and `/use-cases/<slug>/` → `/solutions/<slug>/`.
- Rebuild the sitemap from the new routes. Update internal links, `llms.txt` and `RelatedReading` targets. The blog's rehype link rewriter keeps working.
- Rebaseline the SEO gate only after a reviewed `allow.json` listing the intended removals (the homepage pricing H2, stats, etc.).
- JSON-LD: keep Org/WebSite/SoftwareApplication, and add a `Product`/`SoftwareApplication` per product page.
- Speed: run the cold-cache A/B from `docs/superpowers/plans/2026-11-27-lighthouse-baseline.md`. The homepage LCP image must be preloaded and the rail images lazy-loaded.

## 12. Delivery in stages (each stage shippable)

1. **Shell:** new header with mega menus, footer, removal of the meeting devices, `/contact-sales/`.
2. **Homepage** (testimonials hidden until data arrives).
3. **Products:** template plus the product pages, redirects and sitemap.
4. **Solutions, Enterprise, Security.**
5. **Screenshots pass, copy pass (uz native read), dark theme, RTL, SEO gate, speed A/B, release.**
6. **Testimonials:** ask Bekhruz, drop the data in, done.

Release goes out from `main` via Cloudflare Pages after Bekhruz approves a preview deployment.

## 12a. Calls made after the builder check (correct any)

- **`/features/transcription/` → `/products/transcribe/`.** Its H1, copy and FAQ merge into Transcribe (speakers, languages), and Dicta AI links to it. "Transcription" is the search term people use for that job.
- **Apple Watch gets its own card** in the rail and the mega menu (Bekhruz: every live product gets one), so there are **11 cards**. Superseded by §8: Apple Watch gets its own page, `/products/apple-watch/`, and Apps gets `/products/apps/`.
- **Both sites ship every product, Enterprise and Security.** On dicta.live the IT Park line is dropped, and the language section shows en/ar/ru with Arabic RTL. Redirect lines are written for every locale prefix (`/`, `/ru/`, `/en/`, `/ar/`); a line for a prefix a site doesn't ship is harmless.
- **Solutions keep the existing use-case slugs** (`/solutions/sales-calls/` etc.); "Sales" and "HR" are only menu labels. *By size*: Individuals → `/pricing/`, Teams → `/pricing/` (Business plan), Enterprise → `/enterprise/`.
- **Contact sales is in scope end to end.** `functions/api/contact.js` gains optional `company_size` and `interest` (with limits), the Telegram message gets two extra lines in the same format, and the no-JS `thanksUrl` points to `/contact-sales/#contact-sent`.
- **Screenshots:** web surfaces (meetings, room, recap, webinar, live translation subtitles, uploads, integrations) are captured with Playwright from the seeded workspace. iPhone, iPad and Watch shots come from the November App Store set in `dicta/appstore/screenshots-uz-2026-11/framed-src/`. The keyboard comes from the iOS simulator. If a surface can't be captured, ask Bekhruz for a phone screenshot; never ship a placeholder.
- **The webinar launch-discount banner** moves to `/products/webinars/` unchanged.

## 13. Left to the builder

- Exact copy for every locale (sticking to app facts), the icon for each product, the order of the rail, and the logo-strip fallback if Premier is alone.
- Component breakdown and file names.
- Which mega-menu details show on tablet widths.

## 14. Open questions for Bekhruz

- (None blocking. The main buyer is assumed to be **companies and government**, hence Contact sales sits beside Start free everywhere. Individuals still get Start free first.)
- Enterprise and Security claims: SSO, on-prem, data residency. Confirm what's true before we write those pages.
- Other customer logos we may show besides Premier.

## 15. Kamron's review (17 Dec 2026)

Kamron (PM) approved the direction ("this design I like a lot"). His changes, now part of the design:

- **Screenshots in the page's language.** An English page shows the English app, a Russian page the Russian app, an Uzbek page the Uzbek app (Arabic on dicta.live). Captures are made per locale during the build. Until a locale's capture exists, that page uses the English one, never another language.
- **Images light.** WebP, sized to how big they show (`srcset` for 1x/2x), lazy below the fold, explicit width and height so nothing jumps. Target: hero image under 120 KB.
- **One product page style.** The light layout (Notetaker board) is the standard. The dark Recorder variant is dropped; Recorder keeps its own sections but in the light style.
- **Testimonials ship.** "What our clients say" on the homepage: 3 cards with photo, name, role, company and quote. Only real quotes from real clients (Bekhruz is collecting them, Premier among them). No made-up quotes: a fake review on a company site is a legal and trust risk, and Google gives self-written reviews no rich results anyway.
- **SEO on every page.** One H1, its own title and meta description in each language, canonical, hreflang (uz, ru, en, ar), structured data (Organization, SoftwareApplication per product, FAQPage, BreadcrumbList, BlogPosting), sitemap and 301s. Kamron will send extra SEO notes; they fold into the plan when they arrive.
- **Footer socials.** Telegram, Instagram, Facebook and YouTube icon links in the footer (URLs from Bekhruz).
- **Out of scope:** the site chat assistant is built separately.

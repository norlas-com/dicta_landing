// Registry of product page copy. Later tasks add one entry per page; the copy
// rules test (tests/unit/copy.test.ts) walks every registered module.
import type { PageKey } from "../../../lib/products";
import type { ProductCopyModule } from "./types";
import { notetaker } from "./notetaker.ts";
import { recorder } from "./recorder.ts";
import { meetings } from "./meetings.ts";
import { webinars } from "./webinars.ts";
import { liveTranslation } from "./live-translation.ts";
import { transcribe } from "./transcribe.ts";
import { dictationKeyboard } from "./dictation-keyboard.ts";
import { apps } from "./apps.ts";
import { appleWatch } from "./apple-watch.ts";
import { integrations } from "./integrations.ts";
import { aiOverview } from "./ai-overview.ts";
import { aiSummaries } from "./ai-summaries.ts";
import { aiTasks } from "./ai-tasks.ts";
import { aiAsk } from "./ai-ask.ts";

export const PRODUCT_COPY: Partial<Record<PageKey, ProductCopyModule>> = {
  notetaker,
  recorder,
  meetings,
  webinars,
  "live-translation": liveTranslation,
  transcribe,
  "dictation-keyboard": dictationKeyboard,
  apps,
  "apple-watch": appleWatch,
  integrations,
  ai: aiOverview,
  "ai/summaries": aiSummaries,
  "ai/tasks": aiTasks,
  "ai/ask": aiAsk,
};

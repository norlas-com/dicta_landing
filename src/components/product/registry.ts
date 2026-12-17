// Per-page components. A new product page adds its files and one entry here;
// ProductPage.astro itself does not change.
//   HEROES: replaces the shared PageHero for that page.
//   SIGNATURES: rendered where the copy has `{ kind: "signature" }`. `props`
//   narrows the page's untyped `signature` copy to what the component takes.
import type { AstroComponentFactory } from "astro/runtime/server/index.js";
import type { PageKey } from "../../lib/products";
import type { Locale } from "../../i18n/locales";
import type { SendTheBotCopy } from "../../i18n/pages/products/notetaker";
import type { RecorderSignatureCopy } from "../../i18n/pages/products/recorder";
import NotetakerHero from "./NotetakerHero.astro";
import RecorderHero from "./RecorderHero.astro";
import type { MeetingsSignatureCopy } from "../../i18n/pages/products/meetings";
import type { WebinarsSignatureCopy } from "../../i18n/pages/products/webinars";
import type { LiveTranslationSignatureCopy } from "../../i18n/pages/products/live-translation";
import type { TranscribeSignatureCopy } from "../../i18n/pages/products/transcribe";
import type { KeyboardSignatureCopy } from "../../i18n/pages/products/dictation-keyboard";
import type { AppsSignatureCopy } from "../../i18n/pages/products/apps";
import type { WatchSignatureCopy } from "../../i18n/pages/products/apple-watch";
import type { IntegrationListCopy } from "../../i18n/pages/products/integrations";
import type { SummariesSignatureCopy } from "../../i18n/pages/products/ai-summaries";
import type { TasksSignatureCopy } from "../../i18n/pages/products/ai-tasks";
import type { AskSignatureCopy } from "../../i18n/pages/products/ai-ask";
import type { AiCardsCopy } from "../../i18n/pages/products/ai-overview";
import HourToPage from "./signature/HourToPage.astro";
import TasksToTrello from "./signature/TasksToTrello.astro";
import CitedAnswer from "./signature/CitedAnswer.astro";
import AiCards from "./signature/AiCards.astro";
import MeetingsHero from "./MeetingsHero.astro";
import WebinarsHero from "./WebinarsHero.astro";
import KeyboardHero from "./KeyboardHero.astro";
import AppsHero from "./AppsHero.astro";
import AppleWatchHero from "./AppleWatchHero.astro";
import RoomWithNotes from "./signature/RoomWithNotes.astro";
import StageQa from "./signature/StageQa.astro";
import SubtitleSwitch from "./signature/SubtitleSwitch.astro";
import UploadToText from "./signature/UploadToText.astro";
import TypeVsSpeak from "./signature/TypeVsSpeak.astro";
import DeviceLineup from "./signature/DeviceLineup.astro";
import WristControls from "./signature/WristControls.astro";
import IntegrationList from "./signature/IntegrationList.astro";
import SendTheBot from "./signature/SendTheBot.astro";
import RoundTable from "./signature/RoundTable.astro";

export const HEROES: Partial<Record<PageKey, AstroComponentFactory>> = {
  notetaker: NotetakerHero,
  recorder: RecorderHero,
  meetings: MeetingsHero,
  webinars: WebinarsHero,
  "dictation-keyboard": KeyboardHero,
  apps: AppsHero,
  "apple-watch": AppleWatchHero,
};

export interface SignatureEntry {
  Component: AstroComponentFactory;
  props: (signature: Record<string, unknown>, locale: Locale) => Record<string, unknown>;
}

export const SIGNATURES: Partial<Record<PageKey, SignatureEntry>> = {
  notetaker: { Component: SendTheBot, props: (s) => ({ copy: s as unknown as SendTheBotCopy }) },
  recorder: { Component: RoundTable, props: (s) => ({ copy: (s as unknown as RecorderSignatureCopy).roundTable }) },
  meetings: { Component: RoomWithNotes, props: (s) => ({ copy: (s as unknown as MeetingsSignatureCopy).roomWithNotes }) },
  webinars: { Component: StageQa, props: (s) => ({ copy: (s as unknown as WebinarsSignatureCopy).stage }) },
  "live-translation": { Component: SubtitleSwitch, props: (s) => ({ copy: (s as unknown as LiveTranslationSignatureCopy).subtitleSwitch }) },
  transcribe: { Component: UploadToText, props: (s) => ({ copy: (s as unknown as TranscribeSignatureCopy).uploadToText }) },
  "dictation-keyboard": { Component: TypeVsSpeak, props: (s) => ({ copy: (s as unknown as KeyboardSignatureCopy).typeVsSpeak }) },
  apps: { Component: DeviceLineup, props: (s, locale) => ({ copy: (s as unknown as AppsSignatureCopy).lineup, locale }) },
  "apple-watch": { Component: WristControls, props: (s) => ({ copy: (s as unknown as WatchSignatureCopy).wrist }) },
  ai: { Component: AiCards, props: (s, locale) => ({ copy: s as unknown as AiCardsCopy, locale }) },
  "ai/summaries": { Component: HourToPage, props: (s) => ({ copy: (s as unknown as SummariesSignatureCopy).hourToPage }) },
  "ai/tasks": { Component: TasksToTrello, props: (s) => ({ copy: (s as unknown as TasksSignatureCopy).tasksToTrello }) },
  "ai/ask": { Component: CitedAnswer, props: (s) => ({ copy: (s as unknown as AskSignatureCopy).citedAnswer }) },
  integrations: { Component: IntegrationList, props: (s, locale) => ({ copy: s as unknown as IntegrationListCopy, locale }) },
};

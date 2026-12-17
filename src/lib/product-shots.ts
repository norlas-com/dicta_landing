// Screenshot choice for product pages. Phone captures (m-*, watch) are added
// per locale over time. A page asks for the phone shot it wants; when this
// locale has no capture of its own, it gets a web screenshot of the same thing
// in the same language instead of an English phone.
import type { Locale } from "../i18n/locales";
import type { ShotName } from "./shot-names";

const FILES = import.meta.glob("../assets/shots/*/*.png");

/** True when `src/assets/shots/<locale>/<name>.png` exists (no fallback to en). */
export function hasOwnShot(name: ShotName, locale: Locale): boolean {
  return Object.keys(FILES).some((k) => k.endsWith(`/shots/${locale}/${name}.png`));
}

const WEB_FALLBACK: Partial<Record<ShotName, ShotName>> = {
  "m-recording": "meetings-list",
  "m-recap": "recap",
  "m-transcript": "transcript",
  "m-ask": "ask",
  "m-notetaker": "notetaker-status",
  watch: "meetings-list",
};

/** The shot to render: the phone capture if this locale has it, else its web equivalent. */
export function pickShot(name: ShotName, locale: Locale): ShotName {
  const fallback = WEB_FALLBACK[name];
  if (!fallback) return name;
  return hasOwnShot(name, locale) ? name : fallback;
}

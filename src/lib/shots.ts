import type { ImageMetadata } from "astro";
import type { Locale } from "../i18n/locales";
import { resolveShot } from "./shot-resolve";
import type { ShotName } from "./shot-names";

export { SHOT_NAMES } from "./shot-names";
export type { ShotName } from "./shot-names";
export { resolveShot };

const MAP = import.meta.glob<ImageMetadata>("../assets/shots/*/*.png", { eager: true, import: "default" });

export function hasShot(name: ShotName, locale: Locale, theme: "light" | "dark" = "light"): boolean {
  const light = resolveShot(MAP, name, locale);
  if (!light) return false;
  if (theme === "light") return true;
  const dark = resolveShot(MAP, name, locale, "dark");
  return !!dark && dark !== light;
}

export function shotFor(name: ShotName, locale: Locale, theme: "light" | "dark" = "light"): ImageMetadata {
  const s = resolveShot(MAP, name, locale, theme);
  if (!s) throw new Error(`no screenshot ${name} for ${locale} or en`);
  return s;
}

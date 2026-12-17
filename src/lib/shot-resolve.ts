// Pure screenshot resolution, importable from node tests (no astro/vite).
export type ShotMap<T> = Record<string, T>;

function find<T>(map: ShotMap<T>, locale: string, file: string): T | undefined {
  const hit = Object.keys(map).find((k) => k.endsWith(`/shots/${locale}/${file}.png`));
  return hit ? map[hit] : undefined;
}

/**
 * Order: the locale's own shot, else `en`. A locale never borrows another
 * non-en locale's shot. Dark falls back to the SAME locale's light image
 * (never to en dark) so language never mixes; if the locale has nothing at all
 * the en pair (dark, then light) is used.
 */
export function resolveShot<T>(map: ShotMap<T>, name: string, locale: string, theme: "light" | "dark" = "light"): T | undefined {
  const tryLocale = (loc: string) =>
    (theme === "dark" ? find(map, loc, `${name}.dark`) : undefined) ?? find(map, loc, name);
  const own = find(map, locale, name);
  if (own) return tryLocale(locale);
  return locale === "en" ? undefined : tryLocale("en");
}

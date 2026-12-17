import type { Locale } from "../i18n/locales";
import { appUrl, localePath } from "../i18n/utils";

/** Resolves a ProductPageCopy `heroCta.href` token to a URL. */
export function resolveCta(href: "app" | "download" | "contact", locale: Locale): string {
  if (href === "app") return appUrl("/sign-up");
  if (href === "download") return localePath("/download", locale);
  return localePath("/contact-sales", locale);
}

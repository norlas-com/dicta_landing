/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Dicta API base for the landing chat, default https://api.dicta.uz/v1. */
  readonly PUBLIC_API_BASE?: string;
  /** Cloudflare Turnstile site key for the landing chat; empty skips it (dev). */
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string;
}

// Responsive AVIF + WebP sources for a screenshot, computed in one place so the
// <picture> in Shot.astro and the <link rel="preload"> a page puts in <head>
// name byte-for-byte the same srcset (getImage is deterministic: same input,
// same hashed URLs). A preload whose imagesrcset differs from what the
// <picture> picks downloads a second file.
import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

export const SHOT_WIDTHS = {
  desktop: [640, 960, 1440, 2000, 2880],
  mobile: [320, 480, 780],
} as const;

export interface ShotSources {
  avifSrcset: string;
  webpSrcset: string;
  /** WebP fallback for browsers without srcset. */
  src: string;
  width: number;
  height: number;
  sizes: string;
}

export async function shotSources(img: ImageMetadata, sizes: string, mobile = false): Promise<ShotSources> {
  // Astro drops widths above the source's own width, so small captures never upscale.
  const widths = [...(mobile ? SHOT_WIDTHS.mobile : SHOT_WIDTHS.desktop)];
  const [avif, webp] = await Promise.all(
    (["avif", "webp"] as const).map((format) => getImage({ src: img, widths, sizes, format })),
  );
  return {
    avifSrcset: avif.srcSet.attribute,
    webpSrcset: webp.srcSet.attribute,
    src: webp.src,
    width: Number(webp.attributes.width ?? img.width),
    height: Number(webp.attributes.height ?? img.height),
    sizes,
  };
}

/** The <head> preload for a hero shot: the AVIF set, typed so a browser without AVIF skips it. */
export function shotPreload(s: ShotSources): { srcset: string; sizes: string; type: string } {
  return { srcset: s.avifSrcset, sizes: s.sizes, type: "image/avif" };
}

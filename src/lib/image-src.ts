const OPTIMIZABLE = /\.(?:jpe?g|png|webp|avif)$/i;

/**
 * Route local raster images through the Next.js image optimizer so small
 * display slots (avatars, cards, gallery tiles) stop downloading full-size
 * originals. SVGs and external URLs pass through untouched.
 */
export function optimizedImageSrc(src: string, width: number): string {
  if (!src.startsWith("/") || !OPTIMIZABLE.test(src)) return src;
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}

export function optimizedImageSrcSet(
  src: string,
  widths: number[] = [384, 640, 1080],
): string | undefined {
  if (!src.startsWith("/") || !OPTIMIZABLE.test(src)) return undefined;
  return widths
    .map((width) => `${optimizedImageSrc(src, width)} ${width}w`)
    .join(", ");
}

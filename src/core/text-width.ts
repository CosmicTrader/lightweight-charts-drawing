/*
 * Label width cache: the width of a text in a font, measured once.
 *
 * Every scene build measured each label through a canvas again, on every frame
 * (about a tenth of the build time with fib and position labels, bench/README.md).
 * A width depends only on the font string and the text, so it is kept, keyed by
 * both. The cache is emptied when it reaches MAX entries, which bounds memory
 * when labels carry ever-changing numbers. `clearTextWidthCache` empties it when
 * the page's fonts change (a web font finished loading).
 */

const MAX = 20_000;
const widths = new Map<string, number>();

/** The width of `text` in `font` (a CSS font string): from the cache, or `measure()` once. */
export function cachedTextWidth(font: string, text: string, measure: () => number): number {
  const key = `${font}\u0000${text}`;
  const hit = widths.get(key);
  if (hit !== undefined) return hit;
  const w = measure();
  if (widths.size >= MAX) widths.clear();
  widths.set(key, w);
  return w;
}

/** Forget every measured width (the page's fonts changed). */
export function clearTextWidthCache(): void {
  widths.clear();
}

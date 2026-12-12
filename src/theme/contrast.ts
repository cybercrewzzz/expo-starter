import type { ContrastKind, ThemeColors } from './appTheme';

/** Minimum ratios from WCAG 2.2: 1.4.3 (text 4.5:1, large text 3:1) and 1.4.11 (UI parts 3:1). */
export const MIN_RATIO: Record<ContrastKind, number> = { text: 4.5, large: 3, ui: 3 };

function channel(value: number): number {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

/** Relative luminance of a `#rrggbb` colour (WCAG definition). */
export function luminance(hex: string): number {
  const match = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!match) throw new Error(`Contrast is checked on opaque #rrggbb colours only, got "${hex}"`);
  const n = parseInt(match[1], 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

/** Contrast ratio between two colours, from 1 (same) to 21 (black on white). */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Reads `text.primary` or `components.tabBar.active` from a theme's colours. */
export function colorAt(colors: ThemeColors, path: string): string {
  const value = path.split('.').reduce<unknown>((node, key) => (node as Record<string, unknown>)?.[key], colors);
  if (typeof value !== 'string') throw new Error(`No colour role "${path}" in the theme`);
  return value;
}

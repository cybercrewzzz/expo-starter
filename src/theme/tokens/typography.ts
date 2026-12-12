/**
 * Type ramp. Every text style has a name, a size, a line height, a weight and a font-scaling limit.
 *
 * Font scaling stays on (React Native's `allowFontScaling` is true by default). `maxFontSizeMultiplier`
 * caps how far a style may grow with the user's text-size setting: body text may grow the most,
 * large titles less, so a screen stays usable at the largest setting. Check every screen there.
 *
 * Fonts: `fontFamily: undefined` uses the platform's system font. To use your own font, add the
 * files with the `expo-font` config plugin in app.config.ts (one entry per platform) and set the
 * family names here: the rest of the app reads only these styles.
 */
type TextStyle = {
  readonly fontSize: number;
  readonly lineHeight: number;
  readonly fontWeight: '400' | '600' | '700';
  readonly maxFontSizeMultiplier: number;
  readonly fontFamily?: string;
};

export const typography = {
  largeTitle: { fontSize: 34, lineHeight: 41, fontWeight: '700', maxFontSizeMultiplier: 1.5 },
  title: { fontSize: 28, lineHeight: 34, fontWeight: '700', maxFontSizeMultiplier: 1.6 },
  headline: { fontSize: 20, lineHeight: 25, fontWeight: '600', maxFontSizeMultiplier: 1.8 },
  body: { fontSize: 17, lineHeight: 22, fontWeight: '400', maxFontSizeMultiplier: 2 },
  bodyStrong: { fontSize: 17, lineHeight: 22, fontWeight: '600', maxFontSizeMultiplier: 2 },
  label: { fontSize: 15, lineHeight: 20, fontWeight: '600', maxFontSizeMultiplier: 2 },
  footnote: { fontSize: 13, lineHeight: 18, fontWeight: '400', maxFontSizeMultiplier: 2 },
} as const satisfies Record<string, TextStyle>;

export type TypographyRole = keyof typeof typography;

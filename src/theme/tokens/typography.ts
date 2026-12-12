/**
 * Type ramp. Every text role has a style (size, line height, weight, font) and a font-scaling limit.
 *
 * Font scaling stays on (React Native's `allowFontScaling` is true by default). `maxFontSizeMultiplier`
 * caps how far a role may grow with the user's text-size setting: body text may grow the most,
 * large titles less, so a screen stays usable at the largest setting. Check every screen there.
 *
 * Fonts: no `fontFamily` means the platform's system font. To use your own font, add the files
 * with the `expo-font` config plugin in app.config.ts (one entry per platform) and set
 * `fontFamily` here: the rest of the app reads only these roles.
 *
 * Use: `{ ...theme.typography.body.style }` in a stylesheet, and
 * `maxFontSizeMultiplier={theme.typography.body.maxFontSizeMultiplier}` on the Text.
 */
type TextRole = {
  readonly style: {
    readonly fontSize: number;
    readonly lineHeight: number;
    readonly fontWeight: '400' | '600' | '700';
    readonly fontFamily?: string;
  };
  readonly maxFontSizeMultiplier: number;
};

export const typography = {
  largeTitle: { style: { fontSize: 34, lineHeight: 41, fontWeight: '700' }, maxFontSizeMultiplier: 1.5 },
  title: { style: { fontSize: 28, lineHeight: 34, fontWeight: '700' }, maxFontSizeMultiplier: 1.6 },
  headline: { style: { fontSize: 20, lineHeight: 25, fontWeight: '600' }, maxFontSizeMultiplier: 1.8 },
  body: { style: { fontSize: 17, lineHeight: 22, fontWeight: '400' }, maxFontSizeMultiplier: 2 },
  bodyStrong: { style: { fontSize: 17, lineHeight: 22, fontWeight: '600' }, maxFontSizeMultiplier: 2 },
  label: { style: { fontSize: 15, lineHeight: 20, fontWeight: '600' }, maxFontSizeMultiplier: 2 },
  footnote: { style: { fontSize: 13, lineHeight: 18, fontWeight: '400' }, maxFontSizeMultiplier: 2 },
} as const satisfies Record<string, TextRole>;

export type TypographyRole = keyof typeof typography;

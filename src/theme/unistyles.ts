import { StyleSheet } from 'react-native-unistyles';

import { dark } from './roles/dark';
import { light } from './roles/light';

/**
 * Registers the themes once, before any `StyleSheet.create` runs (the app entry `index.ts`
 * imports this file first). `adaptiveThemes` follows the system light / dark setting;
 * `store/preferences.ts` turns it off when the user picks a theme.
 */
export const themes = { light, dark } as const;
export const breakpoints = { xs: 0, md: 768 } as const;

type AppThemes = typeof themes;
type AppBreakpoints = typeof breakpoints;

declare module 'react-native-unistyles' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface UnistylesThemes extends AppThemes {}
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface UnistylesBreakpoints extends AppBreakpoints {}
}

StyleSheet.configure({
  themes,
  breakpoints,
  settings: { adaptiveThemes: true },
});

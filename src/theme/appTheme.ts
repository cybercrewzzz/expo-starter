import { elevation } from './tokens/elevation';
import { radius } from './tokens/radius';
import { spacing } from './tokens/spacing';
import { typography } from './tokens/typography';

/**
 * The theme contract. Every theme (light, dark, any brand variant) must provide every role below:
 * `export const light = { … } as const satisfies AppTheme` turns a missing role into a compile error.
 *
 * Three layers:
 *   1. palettes/   raw colour scales (no meaning)
 *   2. roles/      what a colour means in one theme (this contract)
 *   3. components  read only `theme.*`, never a palette or a hex value
 *
 * Text roles are named by meaning (primary, secondary, tertiary, disabled), not by look.
 * Roles that belong to one component live under `components`.
 */
export interface Gradient {
  /** At least two colours, first to last. */
  readonly colors: readonly [string, string, ...string[]];
  /** Optional stops (0–1), one per colour. */
  readonly locations?: readonly number[];
  /** Direction in degrees: 0 = bottom to top, 90 = left to right, 180 = top to bottom. */
  readonly angle: number;
}

export interface ThemeColors {
  readonly background: { readonly default: string; readonly subtle: string };
  readonly surface: { readonly default: string; readonly raised: string; readonly overlay: string };
  readonly text: {
    readonly primary: string;
    readonly secondary: string;
    readonly tertiary: string;
    /** Exempt from contrast rules (WCAG: inactive controls), but still readable. */
    readonly disabled: string;
    readonly link: string;
    /** Text and icons on `action.primary`. */
    readonly onAction: string;
  };
  readonly border: { readonly default: string; readonly strong: string; readonly focus: string };
  readonly action: {
    readonly primary: string;
    readonly primaryPressed: string;
    readonly secondary: string;
    readonly secondaryPressed: string;
    /** Text and icons on `action.secondary`. */
    readonly onSecondary: string;
  };
  readonly state: {
    readonly error: string;
    readonly errorSurface: string;
    readonly success: string;
    readonly successSurface: string;
    readonly warning: string;
    readonly warningSurface: string;
    readonly info: string;
    readonly infoSurface: string;
  };
  readonly components: {
    readonly tabBar: { readonly background: string; readonly active: string; readonly inactive: string };
    readonly input: { readonly background: string; readonly border: string; readonly placeholder: string };
  };
  readonly shadow: string;
}

export interface AppTheme {
  readonly name: 'light' | 'dark';
  readonly colors: ThemeColors;
  readonly gradients: { readonly hero: Gradient };
  readonly spacing: typeof spacing;
  readonly radius: typeof radius;
  readonly elevation: typeof elevation;
  readonly typography: typeof typography;
}

/** Shared by every theme: only colours and gradients differ between light and dark. */
export const sharedTokens = { spacing, radius, elevation, typography } as const;

/**
 * Pairs the contrast test checks in every theme (`theme/contrast.test.ts`), WCAG 2.2:
 *   text   4.5:1 (1.4.3, normal text)
 *   large  3:1   (1.4.3, large text: titles)
 *   ui     3:1   (1.4.11, borders, focus rings, icons, controls)
 * Add a pair whenever a component puts one role on top of another.
 */
type ColorPath = `${keyof ThemeColors}.${string}`;
export type ContrastKind = 'text' | 'large' | 'ui';

export const contrastPairs: readonly (readonly [fg: ColorPath, bg: ColorPath, kind: ContrastKind])[] = [
  ['text.primary', 'background.default', 'text'],
  ['text.secondary', 'background.default', 'text'],
  ['text.tertiary', 'background.default', 'text'],
  ['text.link', 'background.default', 'text'],
  ['text.primary', 'surface.raised', 'text'],
  ['text.secondary', 'surface.raised', 'text'],
  ['text.onAction', 'action.primary', 'text'],
  ['text.onAction', 'action.primaryPressed', 'text'],
  ['action.onSecondary', 'action.secondary', 'text'],
  ['action.onSecondary', 'action.secondaryPressed', 'text'],
  ['state.error', 'background.default', 'text'],
  ['state.success', 'background.default', 'text'],
  ['state.warning', 'background.default', 'text'],
  ['state.info', 'background.default', 'text'],
  ['state.error', 'state.errorSurface', 'text'],
  ['state.success', 'state.successSurface', 'text'],
  ['state.warning', 'state.warningSurface', 'text'],
  ['state.info', 'state.infoSurface', 'text'],
  ['components.tabBar.active', 'components.tabBar.background', 'text'],
  ['components.tabBar.inactive', 'components.tabBar.background', 'text'],
  ['components.input.placeholder', 'components.input.background', 'text'],
  ['border.strong', 'background.default', 'ui'],
  ['border.focus', 'background.default', 'ui'],
  ['components.input.border', 'components.input.background', 'ui'],
  ['action.primary', 'background.default', 'ui'],
];

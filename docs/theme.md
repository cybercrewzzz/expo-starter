# Theme

Components read roles, never colours. The theme has three layers:

1. **Palettes** (`src/theme/palettes/`): raw colour scales with no meaning. Only `src/theme/roles/` imports them;
   ESLint blocks palette imports and hex colours anywhere else in `src`.
2. **Roles** (`src/theme/roles/light.ts`, `dark.ts`): what each colour means in one theme. Both satisfy the
   `AppTheme` contract (`src/theme/appTheme.ts`), so a missing role is a compile error.
3. **Components** read `theme.colors.*`, `theme.spacing.*` and the rest through Unistyles.

## Colour roles

| Group        | Roles                                                                       | Use                                             |
| ------------ | --------------------------------------------------------------------------- | ----------------------------------------------- |
| `background` | `default`, `subtle`                                                         | Screen backgrounds                              |
| `surface`    | `default`, `raised`, `overlay`                                              | Cards, sheets, the dimmed layer behind a dialog |
| `text`       | `primary`, `secondary`, `tertiary`, `disabled`, `link`, `onAction`          | By meaning, not by look                         |
| `border`     | `default`, `strong`, `focus`                                                | Dividers, input outlines, focus rings           |
| `action`     | `primary`, `primaryPressed`, `secondary`, `secondaryPressed`, `onSecondary` | Buttons and their pressed state                 |
| `state`      | `error`, `success`, `warning`, `info` and a `*Surface` for each             | Messages and their backgrounds                  |
| `components` | `tabBar.*`, `input.*`                                                       | Roles that belong to one component              |

When a component puts one role on another, add the pair to `contrastPairs` in `appTheme.ts`. The contrast test
(`npm test`) then checks it in every theme: 4.5:1 for text, 3:1 for large text and for UI parts (WCAG 2.2, 1.4.3
and 1.4.11).

## Spacing

| Token | Value | When                                |
| ----- | ----- | ----------------------------------- |
| `xs`  | 4     | Between an icon and its label       |
| `sm`  | 8     | Inside a component (chip, list row) |
| `md`  | 12    | Padding of small controls           |
| `lg`  | 16    | Screen edge padding, between cards  |
| `xl`  | 24    | Between sections of a screen        |
| `xxl` | 32    | Above a screen title, empty states  |

## Radius

| Token  | Value | When                      |
| ------ | ----- | ------------------------- |
| `sm`   | 6     | Inputs, chips             |
| `md`   | 12    | Cards, buttons            |
| `lg`   | 20    | Sheets, dialogs           |
| `full` | 999   | Pills, round icon buttons |

## Type

Every text role (`largeTitle`, `title`, `headline`, `body`, `bodyStrong`, `label`, `footnote`) has a `style` and a
`maxFontSizeMultiplier`. Font scaling stays on; the multiplier caps how far a role grows with the user's text-size
setting. Use `AppText` for all text. Check every screen at the largest text size on both platforms.

## Gradients

Gradients are objects (`colors`, optional `locations`, `angle`), so a gradient component takes everything from the
theme.

## Light, dark and the user's choice

`src/theme/unistyles.ts` registers both themes with adaptive themes on (the system setting decides).
`src/store/preferences.ts` lets the user pick light or dark instead, and remembers the choice.

import { sharedTokens, type AppTheme } from '../appTheme';
import { amber, blue, brand, green, neutral, red } from '../palettes';

/** Layer 2: what each colour means in the dark theme (same palettes as light). */
export const dark = {
  name: 'dark',
  colors: {
    background: { default: neutral[950], subtle: neutral[900] },
    surface: { default: neutral[900], raised: neutral[800], overlay: 'rgba(0, 0, 0, 0.6)' },
    text: {
      primary: neutral[50],
      secondary: neutral[300],
      tertiary: neutral[400],
      disabled: neutral[600],
      link: brand[300],
      onAction: neutral[0],
    },
    border: { default: neutral[800], strong: neutral[500], focus: brand[400] },
    action: {
      // brand[600] is only 2.98:1 against background.default here: the contrast test caught it
      primary: brand[500],
      primaryPressed: brand[600],
      secondary: neutral[800],
      secondaryPressed: neutral[700],
      onSecondary: neutral[50],
    },
    state: {
      error: red[300],
      errorSurface: red[950],
      success: green[300],
      successSurface: green[950],
      warning: amber[300],
      warningSurface: amber[950],
      info: blue[300],
      infoSurface: blue[950],
    },
    components: {
      tabBar: { background: neutral[900], active: brand[300], inactive: neutral[300] },
      input: { background: neutral[900], border: neutral[500], placeholder: neutral[400] },
    },
    shadow: neutral[950],
  },
  gradients: {
    hero: { colors: [brand[950], neutral[950]], angle: 180 },
  },
  ...sharedTokens,
} as const satisfies AppTheme;

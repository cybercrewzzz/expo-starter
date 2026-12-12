import { sharedTokens, type AppTheme } from '../appTheme';
import { amber, blue, brand, green, neutral, red } from '../palettes';

/** Layer 2: what each colour means in the light theme. */
export const light = {
  name: 'light',
  colors: {
    background: { default: neutral[0], subtle: neutral[50] },
    surface: { default: neutral[0], raised: neutral[50], overlay: 'rgba(17, 17, 20, 0.45)' },
    text: {
      primary: neutral[900],
      secondary: neutral[600],
      tertiary: neutral[500],
      disabled: neutral[400],
      link: brand[700],
      onAction: neutral[0],
    },
    border: { default: neutral[200], strong: neutral[500], focus: brand[600] },
    action: {
      primary: brand[600],
      primaryPressed: brand[700],
      secondary: neutral[100],
      secondaryPressed: neutral[200],
      onSecondary: neutral[900],
    },
    state: {
      error: red[700],
      errorSurface: red[50],
      success: green[700],
      successSurface: green[50],
      warning: amber[700],
      warningSurface: amber[50],
      info: blue[700],
      infoSurface: blue[50],
    },
    components: {
      tabBar: { background: neutral[0], active: brand[700], inactive: neutral[600] },
      input: { background: neutral[0], border: neutral[500], placeholder: neutral[500] },
    },
    shadow: neutral[950],
  },
  gradients: {
    hero: { colors: [brand[100], neutral[0]], angle: 180 },
  },
  ...sharedTokens,
} as const satisfies AppTheme;

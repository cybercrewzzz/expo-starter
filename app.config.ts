import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * One config for every environment. `APP_ENV` comes from the EAS build profile (`eas.json` → env);
 * locally it defaults to development. Each environment gets its own name suffix, scheme and
 * bundle / package id, so SIT, UAT and production builds install next to each other.
 *
 * The API URL is NOT set here: the app picks it at run time from its update channel
 * (`src/lib/env.ts`), so one OTA update works on every channel.
 */
const ENVS = ['development', 'sit', 'uat', 'production'] as const;
type AppEnv = (typeof ENVS)[number];

const appEnv = (process.env.APP_ENV ?? 'development') as AppEnv;
if (!ENVS.includes(appEnv)) {
  throw new Error(`APP_ENV must be one of ${ENVS.join(', ')}; got "${process.env.APP_ENV}"`);
}

/** Replace with your own values. The EAS project id comes from `eas init` (not a secret). */
const APP_NAME = 'Expo Starter';
const BASE_ID = 'com.example.expostarter';
const SCHEME = 'expostarter';
const EAS_PROJECT_ID = '';

const isProduction = appEnv === 'production';
const suffix = { development: ' (Dev)', sit: ' (SIT)', uat: ' (UAT)', production: '' }[appEnv];
const appId = isProduction ? BASE_ID : `${BASE_ID}.${appEnv}`;

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: `${APP_NAME}${suffix}`,
  slug: 'expo-starter',
  // The store version: SemVer from the release tag (release/v0.2.0 → 0.2.0). Build numbers are
  // counted by EAS (appVersionSource "remote" + autoIncrement in eas.json).
  version: '0.1.0',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: isProduction ? SCHEME : `${SCHEME}-${appEnv}`,
  userInterfaceStyle: 'automatic',
  ios: {
    bundleIdentifier: appId,
    supportsTablet: true,
    icon: './assets/expo.icon',
  },
  android: {
    package: appId,
    adaptiveIcon: {
      backgroundColor: '#E6F4FE',
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
  },
  web: { favicon: './assets/images/favicon.png' },
  plugins: [
    'expo-router',
    ['expo-splash-screen', { backgroundColor: '#208AEF', image: './assets/images/splash-icon.png', imageWidth: 76 }],
    'expo-secure-store',
  ],
  experiments: { typedRoutes: true, reactCompiler: true },
  // An update only reaches builds whose native code has the same fingerprint.
  runtimeVersion: { policy: 'fingerprint' },
  ...(EAS_PROJECT_ID
    ? { updates: { url: `https://u.expo.dev/${EAS_PROJECT_ID}` }, extra: { eas: { projectId: EAS_PROJECT_ID } } }
    : {}),
});

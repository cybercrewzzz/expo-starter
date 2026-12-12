import { AppText } from '@/components/AppText';
import { Screen } from '@/components/Screen';

/**
 * Shown instead of the app when `lib/env.ts` can't build a valid config: a clear message at start-up
 * instead of a crash on the first request. In a development build, set EXPO_PUBLIC_API_URL in `.env`.
 */
export function ConfigErrorScreen({ problems }: { problems: string[] }) {
  return (
    <Screen>
      <AppText variant="title">The app isn’t configured</AppText>
      {problems.map((problem) => (
        <AppText key={problem} tone="error">
          {problem}
        </AppText>
      ))}
      {__DEV__ ? (
        <AppText tone="secondary">Copy `.env.example` to `.env`, set EXPO_PUBLIC_API_URL, then restart Expo.</AppText>
      ) : null}
    </Screen>
  );
}

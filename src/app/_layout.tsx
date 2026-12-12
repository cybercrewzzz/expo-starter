import { QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import { connectReactNativeEvents, queryClient } from '@/api/queryClient';
import { ConfigErrorScreen } from '@/features/config/ConfigErrorScreen';
import { config } from '@/lib/env';
import { useSession } from '@/store/session';

SplashScreen.preventAutoHideAsync();

/**
 * Routes only put screens together; the logic lives in `src/features`. Signed-in and signed-out
 * routes are separated with Stack.Protected, so a signed-out user can't reach the tabs.
 */
export default function RootLayout() {
  const status = useSession((s) => s.status);

  useEffect(() => {
    useSession.getState().hydrate();
    return connectReactNativeEvents();
  }, []);

  useEffect(() => {
    if (status !== 'loading' || !config.success) SplashScreen.hideAsync();
  }, [status]);

  if (!config.success) {
    return <ConfigErrorScreen problems={config.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`)} />;
  }
  if (status === 'loading') return null;

  return (
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={status === 'signedIn'}>
          <Stack.Screen name="(tabs)" />
        </Stack.Protected>
        <Stack.Protected guard={status === 'signedOut'}>
          <Stack.Screen name="(auth)/sign-in" />
        </Stack.Protected>
      </Stack>
    </QueryClientProvider>
  );
}

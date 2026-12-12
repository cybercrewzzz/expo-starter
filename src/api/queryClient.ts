import NetInfo from '@react-native-community/netinfo';
import { focusManager, onlineManager, QueryClient } from '@tanstack/react-query';
import { AppState, Platform } from 'react-native';

import { toApiError } from './errors';

const NO_RETRY = new Set(['unauthorized', 'forbidden', 'not_found', 'validation', 'bad_response']);

/** One retry policy for the whole app: never retry what can't succeed, reads at most twice. */
export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: (failureCount, error) => !NO_RETRY.has(toApiError(error).code) && failureCount < 2,
        staleTime: 60_000,
      },
      mutations: { retry: false },
    },
  });
}

export const queryClient = createQueryClient();

/**
 * React Native has no browser events, so TanStack Query is told when the connection comes back
 * and when the app returns to the foreground (its React Native guide). Call once; returns cleanup.
 */
export function connectReactNativeEvents(): () => void {
  onlineManager.setEventListener((setOnline) =>
    NetInfo.addEventListener((state) => setOnline(!!state.isConnected)),
  );
  const subscription = AppState.addEventListener('change', (status) => {
    if (Platform.OS !== 'web') focusManager.setFocused(status === 'active');
  });
  return () => subscription.remove();
}

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

/**
 * Tokens live in expo-secure-store: the iOS Keychain, and on Android values encrypted with the
 * Android Keystore. Never in AsyncStorage, which is not encrypted.
 */
const ACCESS = 'auth.accessToken';
const REFRESH = 'auth.refreshToken';
/** Lives in AsyncStorage on purpose: it is deleted with the app, Keychain items may not be. */
const INSTALL_MARKER = 'app.installed';

export type StoredTokens = { accessToken: string; refreshToken: string };

export async function readTokens(): Promise<StoredTokens | null> {
  const [accessToken, refreshToken] = await Promise.all([
    SecureStore.getItemAsync(ACCESS),
    SecureStore.getItemAsync(REFRESH),
  ]);
  return accessToken && refreshToken ? { accessToken, refreshToken } : null;
}

export async function writeTokens(tokens: StoredTokens): Promise<void> {
  await Promise.all([
    SecureStore.setItemAsync(ACCESS, tokens.accessToken),
    SecureStore.setItemAsync(REFRESH, tokens.refreshToken),
  ]);
}

export async function clearTokens(): Promise<void> {
  await Promise.all([SecureStore.deleteItemAsync(ACCESS), SecureStore.deleteItemAsync(REFRESH)]);
}

/**
 * A fresh install starts signed out. On iOS, Keychain items can survive deleting the app, so on
 * the first launch after an install (no marker yet) any old tokens are cleared.
 */
export async function clearTokensAfterReinstall(): Promise<void> {
  if (await AsyncStorage.getItem(INSTALL_MARKER)) return;
  await clearTokens();
  await AsyncStorage.setItem(INSTALL_MARKER, '1');
}

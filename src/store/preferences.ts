import AsyncStorage from '@react-native-async-storage/async-storage';
import { UnistylesRuntime } from 'react-native-unistyles';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

/**
 * The user's theme choice. Not secret and not personal, so AsyncStorage is fine here.
 * 'system' follows the phone's light / dark setting (Unistyles adaptive themes).
 */
export type ThemePreference = 'system' | 'light' | 'dark';

export function applyThemePreference(preference: ThemePreference) {
  if (preference === 'system') {
    UnistylesRuntime.setAdaptiveThemes(true);
    return;
  }
  UnistylesRuntime.setAdaptiveThemes(false);
  UnistylesRuntime.setTheme(preference);
}

interface PreferencesState {
  theme: ThemePreference;
  setTheme: (theme: ThemePreference) => void;
}

export const usePreferences = create<PreferencesState>()(
  persist(
    (set) => ({
      theme: 'system',
      setTheme: (theme) => {
        applyThemePreference(theme);
        set({ theme });
      },
    }),
    {
      name: 'preferences',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        if (state) applyThemePreference(state.theme);
      },
    },
  ),
);

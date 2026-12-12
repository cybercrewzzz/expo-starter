import { useQueryClient } from '@tanstack/react-query';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { usePreferences, type ThemePreference } from '@/store/preferences';
import { useSession } from '@/store/session';

import { AboutLine } from './AboutLine';

const THEME_OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: 'system', label: 'Same as the phone' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export function SettingsScreen() {
  const theme = usePreferences((s) => s.theme);
  const setTheme = usePreferences((s) => s.setTheme);
  const signOut = useSession((s) => s.signOut);
  const queryClient = useQueryClient();

  return (
    <Screen>
      <AppText variant="largeTitle">Settings</AppText>

      <View style={styles.group}>
        <AppText variant="headline">Theme</AppText>
        {THEME_OPTIONS.map((option) => (
          <Button
            key={option.value}
            label={option.label}
            selected={option.value === theme}
            variant={option.value === theme ? 'primary' : 'secondary'}
            onPress={() => setTheme(option.value)}
          />
        ))}
      </View>

      <Button
        label="Sign out"
        variant="secondary"
        onPress={async () => {
          await signOut();
          queryClient.clear(); // the next user must not see this user's cached data
        }}
      />

      <AboutLine />
    </Screen>
  );
}

const styles = StyleSheet.create((theme) => ({
  group: { gap: theme.spacing.sm },
}));

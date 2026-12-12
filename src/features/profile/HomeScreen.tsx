import { ActivityIndicator } from 'react-native';

import { toApiError } from '@/api/errors';
import { errorMessages } from '@/api/messages';
import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';

import { useProfile } from './api';

export function HomeScreen() {
  const profile = useProfile();

  return (
    <Screen>
      <AppText variant="largeTitle">Home</AppText>
      {profile.isPending ? <ActivityIndicator accessibilityLabel="Loading your profile" /> : null}
      {profile.isError ? (
        <>
          <AppText tone="error" role="alert">
            {errorMessages[toApiError(profile.error).code]}
          </AppText>
          <Button label="Try again" variant="secondary" onPress={() => profile.refetch()} />
        </>
      ) : null}
      {profile.data ? (
        <>
          <AppText variant="headline">Welcome back, {profile.data.name}</AppText>
          <AppText tone="secondary">{profile.data.email}</AppText>
        </>
      ) : null}
    </Screen>
  );
}

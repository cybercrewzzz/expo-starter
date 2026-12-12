import { Link } from 'expo-router';

import { AppText } from '@/components/AppText';
import { Screen } from '@/components/Screen';

export default function NotFound() {
  return (
    <Screen>
      <AppText variant="title">This screen doesn’t exist</AppText>
      <Link href="/" role="link">
        <AppText tone="link">Go to the start</AppText>
      </Link>
    </Screen>
  );
}

import * as Application from 'expo-application';
import * as Updates from 'expo-updates';

import { AppText } from '@/components/AppText';
import { getConfig } from '@/lib/env';

/**
 * Version, build number, environment and update id: a bug report that includes this line names the
 * exact code. After an OTA hotfix the store version stays the same; the update id changes.
 */
export function AboutLine() {
  const { appEnv } = getConfig();
  const update = Updates.updateId ? Updates.updateId.slice(0, 8) : 'embedded';
  return (
    <AppText variant="footnote" tone="tertiary" selectable>
      Version {Application.nativeApplicationVersion} ({Application.nativeBuildVersion}) · {appEnv} · update {update}
    </AppText>
  );
}

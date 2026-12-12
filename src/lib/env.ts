import * as Updates from 'expo-updates';
import { z } from 'zod';

/**
 * Which environment is this build? The answer comes from the build's EAS Update channel, not from
 * a variable baked into the JavaScript bundle. That keeps one rule from the strategy true: the same
 * OTA update can be tested on `uat` and then published to `production` without rebuilding it,
 * because each build picks its own API from its channel.
 *
 * Development builds have no channel (`Updates.channel` is null): they use `.env` values instead.
 * Nothing here is secret: API base URLs are public by nature (anyone can read them from the app).
 */
export const AppEnvSchema = z.enum(['development', 'sit', 'uat', 'production']);
export type AppEnv = z.infer<typeof AppEnvSchema>;

const ConfigSchema = z.object({
  appEnv: AppEnvSchema,
  apiUrl: z.url({ message: 'must be a full URL, for example https://api.example.com' }),
});
export type AppConfig = z.infer<typeof ConfigSchema>;

/** Replace the example hosts with your own. */
const apiUrlByChannel: Record<Exclude<AppEnv, 'development'>, string> = {
  sit: 'https://api.sit.example.com',
  uat: 'https://api.uat.example.com',
  production: 'https://api.example.com',
};

export function resolveConfig(channel: string | null, devApiUrl: string | undefined) {
  if (channel === null) {
    return ConfigSchema.safeParse({ appEnv: 'development', apiUrl: devApiUrl });
  }
  const appEnv = AppEnvSchema.exclude(['development']).safeParse(channel);
  if (!appEnv.success) {
    return ConfigSchema.safeParse({ appEnv: channel, apiUrl: undefined });
  }
  return ConfigSchema.safeParse({ appEnv: appEnv.data, apiUrl: apiUrlByChannel[appEnv.data] });
}

/**
 * Checked once at start-up. The root layout shows a clear error screen when this fails,
 * instead of crashing on the first request.
 */
export const config = resolveConfig(Updates.channel, process.env.EXPO_PUBLIC_API_URL);

/** For code that runs only after the root layout has checked `config.success`. */
export function getConfig(): AppConfig {
  if (!config.success) throw new Error('App config is invalid; the root layout should have stopped here');
  return config.data;
}

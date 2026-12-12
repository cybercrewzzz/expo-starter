import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { z } from 'zod';

import { getConfig } from '@/lib/env';
import { useSession } from '@/store/session';

import { toApiError } from './errors';

/**
 * The one API client. Base URL from the checked config, a timeout, the auth header, and one
 * refresh queue: when several requests get a 401 at once, only one refresh call is made and the
 * others wait for it. Every error leaves this file as an ApiError.
 */
// eslint-disable-next-line import/no-named-as-default-member -- axios.create is the documented API
export const api = axios.create({ timeout: 15_000, headers: { 'Content-Type': 'application/json' } });

const TokenPairSchema = z.object({ accessToken: z.string().min(1), refreshToken: z.string().min(1) });
export type TokenPair = z.infer<typeof TokenPairSchema>;

api.interceptors.request.use((request) => {
  request.baseURL = getConfig().apiUrl;
  const token = useSession.getState().accessToken;
  if (token) request.headers.Authorization = `Bearer ${token}`;
  return request;
});

let refreshing: Promise<string> | null = null;

async function refreshAccessToken(): Promise<string> {
  const refreshToken = useSession.getState().refreshToken;
  if (!refreshToken) throw new Error('No refresh token');
  // Plain axios: the refresh call must not go through these interceptors again.
  const { data } = await axios.post(`${getConfig().apiUrl}/auth/refresh`, { refreshToken }, { timeout: 15_000 });
  const tokens = TokenPairSchema.parse(data);
  await useSession.getState().setTokens(tokens);
  return tokens.accessToken;
}

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const request = error.config as (InternalAxiosRequestConfig & { _retried?: boolean }) | undefined;
    if (error.response?.status !== 401 || !request || request._retried) throw toApiError(error);

    request._retried = true;
    try {
      refreshing ??= refreshAccessToken().finally(() => {
        refreshing = null;
      });
      const token = await refreshing;
      request.headers.Authorization = `Bearer ${token}`;
      return api(request);
    } catch {
      await useSession.getState().signOut();
      throw toApiError(error);
    }
  },
);

/**
 * Zod at the boundary: every response is parsed before the app uses it. A backend change then
 * fails here, as an ApiError with code `bad_response`, not as an `undefined` deep in a screen.
 */
export function parseResponse<T extends z.ZodType>(schema: T, data: unknown): z.infer<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    if (__DEV__) console.warn('Response did not match its schema', z.prettifyError(result.error));
    throw toApiError(result.error);
  }
  return result.data;
}

export { TokenPairSchema };

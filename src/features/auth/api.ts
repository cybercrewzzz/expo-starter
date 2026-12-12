import { api, parseResponse, TokenPairSchema, type TokenPair } from '@/api/client';

/** POST /auth/login. Adjust the path and body to your backend; keep the schema check. */
export async function signIn(email: string, password: string): Promise<TokenPair> {
  const { data } = await api.post('/auth/login', { email, password });
  return parseResponse(TokenPairSchema, data);
}

import { create } from 'zustand';

import { clearTokens, clearTokensAfterReinstall, readTokens, writeTokens, type StoredTokens } from '@/lib/tokenStorage';

/**
 * Client state only: is someone signed in, and the tokens the API client needs. The signed-in
 * user's data (name, email…) is server state and lives in the query cache (`useProfile`), never here.
 */
type SessionStatus = 'loading' | 'signedOut' | 'signedIn';

interface SessionState {
  status: SessionStatus;
  accessToken: string | null;
  refreshToken: string | null;
  /** Reads the tokens once at start-up. */
  hydrate: () => Promise<void>;
  /** Stores new tokens (sign-in or refresh) and marks the session signed in. */
  setTokens: (tokens: StoredTokens) => Promise<void>;
  signOut: () => Promise<void>;
}

export const useSession = create<SessionState>()((set) => ({
  status: 'loading',
  accessToken: null,
  refreshToken: null,

  hydrate: async () => {
    await clearTokensAfterReinstall();
    const tokens = await readTokens();
    set(tokens ? { status: 'signedIn', ...tokens } : { status: 'signedOut', accessToken: null, refreshToken: null });
  },

  setTokens: async (tokens) => {
    await writeTokens(tokens);
    set({ status: 'signedIn', ...tokens });
  },

  signOut: async () => {
    await clearTokens();
    set({ status: 'signedOut', accessToken: null, refreshToken: null });
  },
}));

/**
 * Every TanStack Query key, in one place. Invalidate a whole area by its prefix:
 *   queryClient.invalidateQueries({ queryKey: queryKeys.profile.all })
 */
export const queryKeys = {
  profile: {
    all: ['profile'] as const,
    me: () => [...queryKeys.profile.all, 'me'] as const,
  },
} as const;

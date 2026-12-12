import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { api, parseResponse } from '@/api/client';
import { queryKeys } from '@/api/keys';

/** The one definition of a profile: the type comes from the schema, never written twice. */
export const ProfileSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.email(),
});
export type Profile = z.infer<typeof ProfileSchema>;

/** GET /me */
export async function getProfile(): Promise<Profile> {
  const { data } = await api.get('/me');
  return parseResponse(ProfileSchema, data);
}

/** Server state: read it from the query cache wherever it is needed, never copy it into a store. */
export function useProfile() {
  return useQuery({ queryKey: queryKeys.profile.me(), queryFn: getProfile });
}

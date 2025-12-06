import { useQuery } from '@tanstack/react-query';

import { profileApi } from '../api/profileApi';
import { queryKeys } from '@/libs/react-query';

export const useProfileQuery = (userId?: string) => {
  return useQuery({
    queryKey: queryKeys.profile(userId),
    queryFn: () => profileApi.getProfile(userId as string),
    enabled: Boolean(userId),
  });
};

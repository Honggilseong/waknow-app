import { useQuery } from '@tanstack/react-query';

import { allergyApi } from '../api/allergyApi';
import { queryKeys } from '@/libs/react-query';

export const useUserAllergiesQuery = (userId?: string) =>
  useQuery({
    queryKey: queryKeys.userAllergies(userId),
    queryFn: () => allergyApi.fetchUserAllergies(userId as string),
    enabled: Boolean(userId),
  });

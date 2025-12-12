import { useMutation, useQueryClient } from '@tanstack/react-query';

import { allergyApi } from '../api/allergyApi';
import { queryKeys } from '@/libs/react-query';

export const useUpsertUserAllergiesMutation = (userId?: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (codes: string[]) => {
      if (!userId) {
        throw new Error('userId is required to update allergies');
      }
      return allergyApi.replaceUserAllergies(userId, codes);
    },
    onSuccess: data => {
      queryClient.setQueryData(queryKeys.userAllergies(userId), data);
    },
  });
};

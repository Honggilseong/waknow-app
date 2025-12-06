import { useMutation, useQueryClient } from '@tanstack/react-query';

import { profileApi, ProfileRecord } from '../api/profileApi';
import { queryKeys } from '@/libs/react-query';

export const useUpsertProfileMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ProfileRecord) => profileApi.upsertProfile(payload),
    onSuccess: data => {
      queryClient.setQueryData(queryKeys.profile(data.id), data);
    },
  });
};

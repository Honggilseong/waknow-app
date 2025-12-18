import { useQuery } from '@tanstack/react-query';

import { allergyApi } from '../api/allergyApi';
import { queryKeys } from '@/libs/react-query';

export const useAllergyOptionsQuery = () =>
  useQuery({
    queryKey: queryKeys.allergyOptions(),
    queryFn: allergyApi.fetchAllergyOptions,
  });

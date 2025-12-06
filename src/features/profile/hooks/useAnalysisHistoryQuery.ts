import { useQuery } from '@tanstack/react-query';
import { analysisHistoryApi } from '../api/analysisHistoryApi';
import { queryKeys } from '@/libs/react-query';

export const useAnalysisHistoryQuery = () => {
  return useQuery({
    queryKey: queryKeys.analysisHistory(),
    queryFn: () => analysisHistoryApi.fetchAnalysisHistory(),
  });
};

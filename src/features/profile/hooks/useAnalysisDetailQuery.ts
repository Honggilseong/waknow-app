import { useQuery } from '@tanstack/react-query';
import { analysisDetailApi } from '../api/analysisDetailApi';
import { queryKeys } from '@/libs/react-query';

export const useAnalysisDetailQuery = (sessionId?: string) =>
  useQuery({
    queryKey: queryKeys.analysisDetail(sessionId),
    queryFn: () => {
      if (!sessionId) {
        throw new Error('sessionId is required');
      }
      return analysisDetailApi.fetchAnalysisDetail(sessionId);
    },
    enabled: Boolean(sessionId),
  });

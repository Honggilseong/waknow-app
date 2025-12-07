import { useMutation, useQueryClient } from '@tanstack/react-query';

import { AnalyzeRequest, analyzeApi, AnalyzeResponse } from '../api/analyzeApi';
import { queryKeys } from '@/libs/react-query';

export const useAnalyzeMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AnalyzeRequest) => analyzeApi.analyze(payload),
    onSuccess: data => {
      queryClient.invalidateQueries({ queryKey: queryKeys.analysisHistory() });

      const sessionId = (data as AnalyzeResponse | undefined)?.session?.id;
      if (sessionId) {
        queryClient.invalidateQueries({
          queryKey: queryKeys.analysisDetail(sessionId),
        });
      }
    },
  });
};

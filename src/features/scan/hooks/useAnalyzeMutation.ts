import { useMutation } from '@tanstack/react-query';

import { AnalyzeRequest, analyzeApi } from '../api/analyzeApi';

export const useAnalyzeMutation = () => {
  return useMutation({
    mutationFn: (payload: AnalyzeRequest) => analyzeApi.analyze(payload),
  });
};

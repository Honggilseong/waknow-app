export const queryKeys = {
  profile: (userId?: string) => ['profile', userId ?? ''],
  analysisHistory: () => ['analysisHistory'],
  analysisDetail: (sessionId?: string) => ['analysisDetail', sessionId ?? ''],
};

export const queryKeys = {
  profile: (userId?: string) => ['profile', userId ?? ''],
  analysisHistory: () => ['analysisHistory'],
  analysisDetail: (sessionId?: string) => ['analysisDetail', sessionId ?? ''],
  allergyOptions: () => ['allergyOptions'],
  userAllergies: (userId?: string) => ['userAllergies', userId ?? ''],
};

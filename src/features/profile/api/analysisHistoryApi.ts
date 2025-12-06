import { supabase } from '@/libs/supabase';

export type AnalysisSession = {
  id: string;
  product_name: string | null;
  score: number | null;
  allergy_count: number | null;
  warning_count: number | null;
  created_at: string | null;
};

const fetchAnalysisHistory = async (): Promise<AnalysisSession[]> => {
  const { data, error } = await supabase
    .from('analysis_sessions')
    .select(
      'id, product_name, score, allergy_count, warning_count, created_at',
    )
    .order('created_at', { ascending: false });

  if (error) {
    throw error;
  }

  return data ?? [];
};

export const analysisHistoryApi = {
  fetchAnalysisHistory,
};

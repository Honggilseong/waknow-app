import { supabase } from '@/libs/supabase';
import { IngredientType } from '@/features/common/screens/product-result/components/ingredients/mockData';

export type AnalysisIngredient = {
  id: string;
  name: string;
  type: IngredientType;
  reason: string | null;
};

export type AnalysisDetail = {
  id: string;
  product_name: string | null;
  score: number | null;
  allergy_count: number | null;
  warning_count: number | null;
  created_at: string | null;
  ingredients: AnalysisIngredient[];
};

const fetchAnalysisDetail = async (
  sessionId: string,
): Promise<AnalysisDetail> => {
  const { data, error } = await supabase
    .from('analysis_sessions')
    .select(
      `
        id,
        product_name,
        score,
        allergy_count,
        warning_count,
        created_at,
        ingredients:analysis_ingredients(
          id,
          name,
          type,
          reason
        )
      `,
    )
    .eq('id', sessionId)
    .single();

  if (error) {
    throw error;
  }

  if (!data) {
    throw new Error('Analysis session not found');
  }

  return {
    ...data,
    ingredients: data.ingredients ?? [],
  };
};

export const analysisDetailApi = {
  fetchAnalysisDetail,
};

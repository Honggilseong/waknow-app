import { supabase } from '@/libs/supabase';

export type AnalyzeRequest = {
  rawText: string;
  imageUri: string;
};

export type AnalyzeIngredient = {
  session_id?: string;
  name: string;
  type: string;
  reason?: string | null;
};

export type AnalyzeResponse = {
  success?: boolean;
  session?: {
    id?: string;
  };
  ingredients?: AnalyzeIngredient[];
  error?: string;
};

const analyze = async ({
  rawText,
  imageUri,
}: AnalyzeRequest): Promise<AnalyzeResponse> => {
  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

  if (sessionError) {
    throw sessionError;
  }

  const userId = sessionData.session?.user?.id;

  if (!userId) {
    throw new Error('User session is missing.');
  }

  const { data, error } = await supabase.functions.invoke<AnalyzeResponse>(
    'analyze',
    {
      body: {
        user_id: userId,
        image_url: imageUri,
        raw_text: rawText,
      },
    },
  );

  if (error) {
    throw error;
  }

  if (!data) {
    throw new Error('No data returned from analyze function.');
  }

  if (data.error) {
    throw new Error(data.error);
  }

  return data;
};

export const analyzeApi = {
  analyze,
};

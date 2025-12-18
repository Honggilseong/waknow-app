import { supabase } from '@/libs/supabase';

const ALLERGY_ITEMS_TABLE = 'allergy_items';
const USER_ALLERGIES_TABLE = 'user_allergies';

const fetchAllergyOptions = async () => {
  const { data, error } = await supabase
    .from<{ code: string }>(ALLERGY_ITEMS_TABLE)
    .select('code')
    .order('code', { ascending: true });

  if (error) {
    throw error;
  }

  return (data ?? []).map(item => item.code);
};

const fetchUserAllergies = async (userId: string) => {
  const { data, error } = await supabase
    .from<{ code: string }>(USER_ALLERGIES_TABLE)
    .select('code')
    .eq('user_id', userId);

  if (error) {
    throw error;
  }

  return (data ?? []).map(item => item.code);
};

const replaceUserAllergies = async (userId: string, codes: string[]) => {
  const uniqueCodes = Array.from(new Set(codes));

  const { data: current, error: currentError } = await supabase
    .from<{ code: string }>(USER_ALLERGIES_TABLE)
    .select('code')
    .eq('user_id', userId);

  if (currentError) {
    throw currentError;
  }

  const currentCodes = new Set((current ?? []).map(item => item.code));
  const nextCodes = new Set(uniqueCodes);

  const toInsert = uniqueCodes
    .filter(code => !currentCodes.has(code))
    .map(code => ({
      user_id: userId,
      code,
    }));

  const toDelete = (current ?? [])
    .filter(item => !nextCodes.has(item.code))
    .map(item => item.code);

  if (toDelete.length) {
    const { error: deleteError } = await supabase
      .from(USER_ALLERGIES_TABLE)
      .delete()
      .eq('user_id', userId)
      .in('code', toDelete);

    if (deleteError) {
      throw deleteError;
    }
  }

  if (toInsert.length) {
    const { error: insertError } = await supabase
      .from(USER_ALLERGIES_TABLE)
      .insert(toInsert);

    if (insertError) {
      throw insertError;
    }
  }

  return Array.from(nextCodes);
};

export const allergyApi = {
  fetchAllergyOptions,
  fetchUserAllergies,
  replaceUserAllergies,
};

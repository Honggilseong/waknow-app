import { supabase } from '@/libs/supabase';

export type ProfileRecord = {
  id: string;
  email?: string;
  signup_provider?: string;
  signup_at?: string;
  last_sign_in_at?: string;
  created_at?: string;
  updated_at?: string;
};

const PROFILE_TABLE = 'profiles';

const getProfile = async (userId: string) => {
  const { data, error } = await supabase
    .from<ProfileRecord>(PROFILE_TABLE)
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    throw error;
  }

  if (!data) {
    throw new Error('Profile not found');
  }

  return data;
};

const upsertProfile = async (payload: ProfileRecord) => {
  const { data, error } = await supabase
    .from<ProfileRecord>(PROFILE_TABLE)
    .upsert(payload)
    .select()
    .single();

  if (error) {
    throw error;
  }

  if (!data) {
    throw new Error('Profile not returned');
  }

  return data;
};

export const profileApi = {
  getProfile,
  upsertProfile,
};

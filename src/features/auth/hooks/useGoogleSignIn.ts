import { useCallback, useState } from 'react';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { Session } from '@supabase/supabase-js';
import Config from 'react-native-config';

import { supabase } from '@/libs/supabase';

const DEFAULT_ERROR = 'Something went wrong. Please try again.';

const normalizeGoogleError = (error: any) => {
  if (!error) {
    return DEFAULT_ERROR;
  }

  if (error.code === statusCodes.SIGN_IN_CANCELLED) {
    return 'Sign-in was cancelled.';
  }

  if (error.code === statusCodes.IN_PROGRESS) {
    return 'Sign-in is already in progress.';
  }

  if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
    return 'Google Play Services is unavailable.';
  }

  return error.message ?? DEFAULT_ERROR;
};

export const useGoogleSignIn = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  GoogleSignin.configure({
    webClientId: Config.GOOGLE_WEB_CLIENT_ID,
    iosClientId: Config.GOOGLE_ISO_CLIENT_ID,
  });

  const signInWithGoogle = useCallback(async (): Promise<Session | null> => {
    setError(null);
    setIsLoading(true);

    try {
      await GoogleSignin.hasPlayServices();
      const { data, type } = await GoogleSignin.signIn();

      if (type === 'success' && data?.idToken) {
        const { data: authData, error: authError } =
          await supabase.auth.signInWithIdToken({
            provider: 'google',
            token: data.idToken,
          });

        if (authError) {
          throw authError;
        }

        return authData.session ?? null;
      }

      throw new Error('No ID token present.');
    } catch (err: any) {
      setError(normalizeGoogleError(err));
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { signInWithGoogle, isLoading, error };
};

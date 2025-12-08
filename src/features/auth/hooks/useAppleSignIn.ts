import { useCallback, useState } from 'react';
import { Platform } from 'react-native';
import {
  appleAuth,
  appleAuthAndroid,
} from '@invertase/react-native-apple-authentication';
import { Session } from '@supabase/supabase-js';
import Config from 'react-native-config';

import { supabase } from '@/libs/supabase';
import { createAuthNonce, createAuthState } from '../utils/authRandom';

const DEFAULT_ERROR = 'Something went wrong. Please try again.';
const CONFIG_ERROR = 'Apple sign-in is not configured for this platform.';
const APPLE_UNAVAILABLE = 'Apple sign-in is not available on this device.';

const normalizeAppleError = (error: any) => {
  if (!error) {
    return DEFAULT_ERROR;
  }

  if (error.code === appleAuth?.Error?.CANCELED) {
    return 'Sign-in was cancelled.';
  }

  if (error.code === appleAuthAndroid?.Error?.SIGNIN_CANCELLED) {
    return 'Sign-in was cancelled.';
  }

  if (error.code === appleAuth?.Error?.FAILED) {
    return 'Apple sign-in failed. Please try again.';
  }

  if (error.code === appleAuthAndroid?.Error?.NOT_CONFIGURED) {
    return CONFIG_ERROR;
  }

  if (error.message?.toLowerCase()?.includes('not supported')) {
    return APPLE_UNAVAILABLE;
  }

  return error.message ?? DEFAULT_ERROR;
};

const signInOnIos = async (nonce: string): Promise<Session | null> => {
  if (!appleAuth.isSupported) {
    throw new Error(APPLE_UNAVAILABLE);
  }

  const appleResponse = await appleAuth.performRequest({
    requestedOperation: appleAuth.Operation.LOGIN,
    requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
    nonce,
  });

  if (!appleResponse.identityToken) {
    throw new Error('No identity token returned from Apple.');
  }

  const { data, error } = await supabase.auth.signInWithIdToken({
    provider: 'apple',
    token: appleResponse.identityToken,
    nonce,
  });

  if (error) {
    throw error;
  }

  return data.session ?? null;
};

const signInOnAndroid = async (
  nonce: string,
  state: string,
  clientId?: string,
  redirectUri?: string,
): Promise<Session | null> => {
  if (!clientId || !redirectUri) {
    throw new Error(CONFIG_ERROR);
  }

  if (!appleAuthAndroid.isSupported) {
    throw new Error(APPLE_UNAVAILABLE);
  }

  appleAuthAndroid.configure({
    clientId,
    redirectUri,
    responseType: appleAuthAndroid.ResponseType.ALL,
    scope: appleAuthAndroid.Scope.ALL,
    nonce,
    state,
  });

  const appleResponse = await appleAuthAndroid.signIn();
  if (!appleResponse.id_token) {
    throw new Error('No identity token returned from Apple.');
  }

  const { data, error } = await supabase.auth.signInWithIdToken({
    provider: 'apple',
    token: appleResponse.id_token,
    nonce,
  });

  if (error) {
    throw error;
  }

  return data.session ?? null;
};

export const useAppleSignIn = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signInWithApple = useCallback(async (): Promise<Session | null> => {
    setError(null);
    setIsLoading(true);

    const nonce = createAuthNonce();
    const state = createAuthState();

    try {
      if (Platform.OS === 'ios') {
        return await signInOnIos(nonce);
      }

      return await signInOnAndroid(
        nonce,
        state,
        Config.APPLE_SERVICE_ID,
        Config.APPLE_REDIRECT_URI,
      );
    } catch (err: any) {
      setError(normalizeAppleError(err));
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { signInWithApple, isLoading, error };
};

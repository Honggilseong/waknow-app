import React, { useCallback } from 'react';
import { GoogleSigninButton } from '@react-native-google-signin/google-signin';

import { useGoogleSignIn } from '@/features/auth/hooks/useGoogleSignIn';

export default function GoogleSignin() {
  const { signInWithGoogle, isLoading } = useGoogleSignIn();

  const handlePress = useCallback(() => {
    if (!isLoading) {
      signInWithGoogle();
    }
  }, [isLoading, signInWithGoogle]);

  return (
    <GoogleSigninButton
      size={GoogleSigninButton.Size.Wide}
      color={GoogleSigninButton.Color.Dark}
      onPress={handlePress}
      disabled={isLoading}
    />
  );
}

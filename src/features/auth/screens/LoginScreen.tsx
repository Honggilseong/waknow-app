import React, { useCallback, useMemo } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

import { Card, CommonSafeArea, Text } from '@/components';
import { SocialLoginButton } from '@/features/auth/components/SocialLoginButton';
import { useAppleSignIn } from '../hooks/useAppleSignIn';
import { useGoogleSignIn } from '../hooks/useGoogleSignIn';
import { AuthStackParamList } from '@/navigation/types';

const LoginScreen = () => {
  const { t } = useTranslation();
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParamList, 'Login'>>();

  const {
    signInWithGoogle,
    isLoading: isGoogleLoading,
    error: googleError,
  } = useGoogleSignIn();
  const {
    signInWithApple,
    isLoading: isAppleLoading,
    error: appleError,
  } = useAppleSignIn();

  const isLoading = isGoogleLoading || isAppleLoading;
  const error = useMemo(
    () => appleError ?? googleError,
    [appleError, googleError],
  );
  const googleButtonTitle = useMemo(
    () =>
      isGoogleLoading
        ? t('auth.login.google.connecting')
        : t('auth.login.google.continue'),
    [isGoogleLoading, t],
  );
  const appleButtonTitle = useMemo(
    () =>
      isAppleLoading
        ? t('auth.login.apple.connecting')
        : t('auth.login.apple.continue'),
    [isAppleLoading, t],
  );

  const handleOpenTerms = useCallback(() => {
    navigation.navigate('TermsOfService');
  }, [navigation]);

  const handleOpenPrivacy = useCallback(() => {
    navigation.navigate('PrivacyPolicy');
  }, [navigation]);

  return (
    <CommonSafeArea>
      <View style={styles.container}>
        <View style={styles.hero}>
          <Text size="3xl" weight="bold">
            WaKnow
          </Text>
          <Text size="lg" muted style={styles.subtitle}>
            {t('auth.login.headline')}
          </Text>
        </View>

        <Card style={styles.card}>
          <Text size="lg" weight="semibold" style={styles.cardTitle}>
            {t('auth.login.cardTitle')}
          </Text>

          {error ? (
            <Text
              size="sm"
              color="danger"
              style={styles.error}
              testID="login-error"
            >
              {error}
            </Text>
          ) : null}

          <SocialLoginButton
            provider="google"
            title={googleButtonTitle}
            onPress={signInWithGoogle}
            isLoading={isGoogleLoading}
            disabled={isLoading}
            testID="google-signin-button"
          />

          <SocialLoginButton
            provider="apple"
            title={appleButtonTitle}
            onPress={signInWithApple}
            isLoading={isAppleLoading}
            disabled={isLoading}
            testID="apple-signin-button"
          />
        </Card>

        <Text size="xs" muted style={styles.footer}>
          {t('auth.login.footer.prefix')}{' '}
          <Text
            size="xs"
            weight="semibold"
            color="secondary"
            onPress={handleOpenTerms}
            style={styles.link}
          >
            {t('auth.login.footer.terms')}
          </Text>{' '}
          {t('auth.login.footer.connector')}{' '}
          <Text
            size="xs"
            weight="semibold"
            color="secondary"
            onPress={handleOpenPrivacy}
            style={styles.link}
          >
            {t('auth.login.footer.privacy')}
          </Text>
          {t('auth.login.footer.suffix')}
        </Text>
      </View>
    </CommonSafeArea>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    paddingVertical: theme.spacing.xl,
    gap: theme.spacing.lg,
    justifyContent: 'center',
  },
  hero: {
    gap: theme.spacing.sm,
  },
  subtitle: {
    lineHeight: 22,
  },
  card: {
    gap: theme.spacing.md,
  },
  cardTitle: {
    marginBottom: theme.spacing.xs,
  },
  error: {
    marginTop: theme.spacing.sm,
  },
  footer: {
    textAlign: 'center',
    lineHeight: 18,
  },
  link: {
    textDecorationLine: 'underline',
  },
}));

export default LoginScreen;

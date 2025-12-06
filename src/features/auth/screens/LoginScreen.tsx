import React from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button, Card, CommonSafeArea, Text } from '@/components';
import { useGoogleSignIn } from '../hooks/useGoogleSignIn';

const LoginScreen = () => {
  const { signInWithGoogle, isLoading, error } = useGoogleSignIn();

  return (
    <CommonSafeArea>
      <View style={styles.container}>
        <View style={styles.hero}>
          <Text size="3xl" weight="bold">
            WaKnow
          </Text>
          <Text size="lg" muted style={styles.subtitle}>
            Know what goes into every product you use.
          </Text>
        </View>

        <Card style={styles.card}>
          <Text size="lg" weight="semibold" style={styles.cardTitle}>
            Sign in to continue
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

          <Button
            title={isLoading ? 'Connecting...' : 'Continue with Google'}
            onPress={signInWithGoogle}
            disabled={isLoading}
            style={styles.button}
            testID="google-signin-button"
          />
        </Card>

        <Text size="xs" muted style={styles.footer}>
          By continuing, you agree to the WaKnow terms and privacy policy.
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
  button: {
    marginTop: theme.spacing.sm,
  },
  error: {
    marginTop: theme.spacing.sm,
  },
  footer: {
    textAlign: 'center',
    lineHeight: 18,
  },
}));

export default LoginScreen;

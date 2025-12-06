import React from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { SignOutIcon } from 'phosphor-react-native';

import { Card, Text } from '@/components';

type Props = {
  title: string;
  description: string;
  buttonLabel: string;
  isLoading?: boolean;
  onLogoutPress: () => void;
};

export const LogoutCard = ({
  title,
  description,
  buttonLabel,
  isLoading = false,
  onLogoutPress,
}: Props) => {
  const { theme } = useUnistyles();

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Text size="lg" weight="semibold">
          {title}
        </Text>
        <Text size="sm" color="secondary" style={styles.subtitle}>
          {description}
        </Text>
      </View>

      <Pressable
        accessibilityRole="button"
        disabled={isLoading}
        onPress={onLogoutPress}
        style={({ pressed }) => [
          styles.logoutButton,
          { backgroundColor: theme.colors.danger },
          pressed && styles.pressed,
          isLoading && styles.disabled,
        ]}
      >
        {isLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <View style={styles.logoutContent}>
            <SignOutIcon size={18} color="#fff" weight="bold" />
            <Text weight="semibold" style={styles.logoutText}>
              {buttonLabel}
            </Text>
          </View>
        )}
      </Pressable>
    </Card>
  );
};

const styles = StyleSheet.create(theme => ({
  card: {
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  header: {
    gap: theme.spacing.xs,
  },
  subtitle: {
    lineHeight: 20,
  },
  logoutButton: {
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  logoutText: {
    color: '#fff',
  },
  pressed: {
    opacity: 0.9,
  },
  disabled: {
    opacity: 0.8,
  },
}));

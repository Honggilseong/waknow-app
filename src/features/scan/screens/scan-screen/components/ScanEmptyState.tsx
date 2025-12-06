import React from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useTranslation } from 'react-i18next';

import { Text } from '@/components';

export const ScanEmptyState = () => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text size="2xl" weight="bold">
        {t('scan.screen.title')}
      </Text>
      <Text color="secondary" style={styles.subtitle}>
        {t('scan.screen.subtitle')}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
}));

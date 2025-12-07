import React from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useTranslation } from 'react-i18next';
import { ArrowDownIcon, QrCodeIcon } from 'phosphor-react-native';

import { Text } from '@/components';

export const HomeEmptyState = () => {
  const { t } = useTranslation();
  const { theme } = useUnistyles();

  return (
    <View style={styles.container}>
      <View style={styles.iconWrapper}>
        <View style={styles.iconInner}>
          <QrCodeIcon size={32} color={theme.colors.primary} weight="fill" />
        </View>
      </View>

      <Text size="xl" weight="bold" style={styles.title}>
        {t('home.empty.title')}
      </Text>
      <Text color="secondary" style={styles.description}>
        {t('home.empty.description')}
      </Text>

      <ArrowDownIcon
        size={24}
        color={theme.colors.primary}
        style={styles.arrow}
      />
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.md,
    paddingVertical: theme.spacing.xl,
  },
  iconWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: theme.colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.colors.primary,
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 10,
  },
  iconInner: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
    color: theme.colors.textSecondary,
  },
  ctaButton: {
    alignSelf: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  arrow: {
    marginTop: theme.spacing.xs,
  },
}));

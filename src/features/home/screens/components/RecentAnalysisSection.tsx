import React, { useMemo } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useTranslation } from 'react-i18next';
import { ArrowRightIcon } from 'phosphor-react-native';

import { Button, Text } from '@/components';
import { AnalysisHistoryItem } from '@/features/profile/screens/analysis-history/components/AnalysisHistoryItem';
import { AnalysisSession } from '@/features/profile/api/analysisHistoryApi';

type Props = {
  history: AnalysisSession[];
  isBusy: boolean;
  isError: boolean;
  onRetry: () => void;
  onPressItem: (id: string) => void;
  onPressSeeAll: () => void;
};

const MAX_RECENT_ITEMS = 3;

export const RecentAnalysisSection = ({
  history,
  isBusy,
  isError,
  onRetry,
  onPressItem,
  onPressSeeAll,
}: Props) => {
  const { t } = useTranslation();
  const { theme } = useUnistyles();
  const recentItems = useMemo(
    () => history.slice(0, MAX_RECENT_ITEMS),
    [history],
  );

  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <Text size="lg" weight="bold">
          {t('home.recentTitle')}
        </Text>

        {history.length > 0 && (
          <Pressable
            accessibilityRole="button"
            onPress={onPressSeeAll}
            style={({ pressed }) => [styles.seeAll, pressed && styles.pressed]}
          >
            <Text size="sm" weight="semibold" color="secondary">
              {t('home.viewAll')}
            </Text>
            <ArrowRightIcon size={16} color={theme.colors.primary} />
          </Pressable>
        )}
      </View>

      {isBusy && (
        <View style={styles.loader}>
          <ActivityIndicator color={theme.colors.primary} />
          <Text size="sm" color="secondary" style={styles.loaderText}>
            {t('home.loading')}
          </Text>
        </View>
      )}

      {!isBusy && isError && (
        <View style={styles.stateCard}>
          <Text weight="semibold" style={styles.stateText}>
            {t('profile.history.error')}
          </Text>
          <Button
            title={t('common.retry')}
            size="sm"
            variant="outline"
            onPress={onRetry}
          />
        </View>
      )}

      {!isBusy && !isError && recentItems.length > 0 && (
        <View style={styles.list}>
          {recentItems.map(item => (
            <AnalysisHistoryItem
              key={item.id}
              item={item}
              onPress={onPressItem}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    gap: theme.spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  list: {
    gap: theme.spacing.sm,
  },
  loader: {
    paddingVertical: theme.spacing.lg,
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  loaderText: {
    color: theme.colors.textSecondary,
  },
  stateCard: {
    padding: theme.spacing.lg,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.card,
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  stateText: {
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
}));

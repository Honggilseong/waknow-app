import React, { useMemo } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useTranslation } from 'react-i18next';

import { Header, ScrollView } from '@/components';
import { useAnalysisHistoryQuery } from '@/features/profile/hooks/useAnalysisHistoryQuery';
import { AnalysisHistoryItem } from './components/AnalysisHistoryItem';
import { AnalysisHistoryState } from './components/AnalysisHistoryState';
import { useAppNavigation } from '@/navigation/hooks';

const AnalysisHistoryScreen = () => {
  const { t } = useTranslation();
  const { theme } = useUnistyles();
  const { data, isLoading, isError, refetch, isRefetching } =
    useAnalysisHistoryQuery();
  const navigation = useAppNavigation();

  const list = useMemo(() => data ?? [], [data]);
  const isBusy = isLoading || isRefetching;

  const handlePressItem = (id: string) => {
    navigation.push('ProductResultScreen', { sessionId: id });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Header title={t('profile.history.title')} showBackButton />

      {isBusy && (
        <View style={styles.center}>
          <ActivityIndicator color={theme.colors.primary} />
        </View>
      )}

      {!isBusy && isError && (
        <AnalysisHistoryState
          message={t('profile.history.error')}
          actionLabel={t('profile.history.retry')}
          onAction={refetch}
        />
      )}

      {!isBusy && !isError && !list.length && (
        <AnalysisHistoryState message={t('profile.history.empty')} />
      )}

      {!isBusy &&
        !isError &&
        list.map(item => (
          <AnalysisHistoryItem
            key={item.id}
            item={item}
            onPress={handlePressItem}
          />
        ))}
    </ScrollView>
  );
};

export default AnalysisHistoryScreen;

const styles = StyleSheet.create(theme => ({
  container: {
    flexGrow: 1,
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  center: {
    alignItems: 'center',
    paddingVertical: theme.spacing.lg,
  },
}));

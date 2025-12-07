import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native-unistyles';

import { ScrollView } from '@/components';
import { useAnalysisHistoryQuery } from '@/features/profile/hooks/useAnalysisHistoryQuery';
import { useAppNavigation } from '@/navigation/hooks';
import { HomeHero } from './components/HomeHero';
import { RecentAnalysisSection } from './components/RecentAnalysisSection';
import { HomeEmptyState } from './components/HomeEmptyState';

const HomeScreen = () => {
  const navigation = useAppNavigation();
  const { data, isLoading, isRefetching, isError, refetch } =
    useAnalysisHistoryQuery();

  const history = useMemo(() => data ?? [], [data]);
  const isBusy = isLoading || isRefetching;

  const handleOpenHistory = () => {
    navigation.navigate('ProfileStack', {
      screen: 'AnalysisHistoryScreen',
    } as never);
  };

  const handleOpenSession = (id: string) => {
    navigation.navigate('ProductResultScreen', { sessionId: id } as never);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <HomeHero />

      <RecentAnalysisSection
        history={history}
        isBusy={isBusy}
        isError={isError}
        onRetry={refetch}
        onPressItem={handleOpenSession}
        onPressSeeAll={handleOpenHistory}
      />

      {!isBusy && !isError && history.length === 0 && <HomeEmptyState />}
    </ScrollView>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flexGrow: 1,
    gap: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
  },
}));

export default HomeScreen;

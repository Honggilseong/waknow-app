import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native-unistyles';

import { Header, ScrollView, Text } from '@/components';
import { useAppRoute } from '@/navigation/hooks';
import ProductInfo from './components/ProductInfo';
import { ScoreCard } from './components/ScoreCard';
import { IngredientsTopTabs } from './components/ingredients/IngredientsTopTabs';
import { Ingredient, IngredientType } from './components/ingredients/mockData';
import { useAnalysisDetailQuery } from '@/features/profile/hooks/useAnalysisDetailQuery';

export const ProductResultScreen = () => {
  const { t } = useTranslation();
  const route = useAppRoute<'ProductResultScreen'>();
  const sessionId = route.params?.sessionId;
  const {
    data: detail,
    isLoading,
    isError,
    refetch,
  } = useAnalysisDetailQuery(sessionId);

  const normalizeIngredientType = (type?: string): IngredientType => {
    if (type === 'danger' || type === 'warning' || type === 'safe') {
      return type;
    }
    return 'safe';
  };

  const ingredients = useMemo<Ingredient[]>(() => {
    if (detail?.ingredients?.length) {
      return detail.ingredients.map(item => ({
        id: item.id,
        name: item.name,
        type: normalizeIngredientType(item.type),
        reason: item.reason,
      }));
    }

    return route.params?.ingredients ?? [];
  }, [detail?.ingredients, route.params]);

  const productName =
    detail?.product_name?.trim() ||
    route.params?.productName?.trim() ||
    t('result.productName');

  const score = useMemo(() => {
    if (typeof detail?.score === 'number') {
      return detail.score;
    }

    if (!ingredients.length) {
      return 100;
    }

    const safeCount = ingredients.filter(item => item.type === 'safe').length;
    const warningCount = ingredients.filter(
      item => item.type === 'warning',
    ).length;
    const weightedSafe = safeCount + warningCount * 0.5;

    return Math.max(
      0,
      Math.min(100, Math.round((weightedSafe / ingredients.length) * 100)),
    );
  }, [detail?.score, ingredients]);

  return (
    <ScrollView
      stickyHeaderIndices={[4]}
      contentContainerStyle={styles.container}
    >
      <Header title={t('result.header')} showBackButton />
      {/* <ProductInfo name={productName} /> */}
      <ScoreCard score={score} />
      <IngredientsTopTabs
        ingredients={ingredients}
        isLoading={isLoading}
        error={isError ? t('profile.history.error') : null}
        onRetry={isError ? refetch : undefined}
      />
      <Text color="secondary" size="sm" style={styles.disclaimer}>
        {t('result.disclaimer')}
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    paddingBottom: theme.spacing.lg,
  },
  disclaimer: {
    marginTop: theme.spacing.lg,
    paddingHorizontal: theme.spacing.lg,
    textAlign: 'center',
    lineHeight: 20,
  },
}));

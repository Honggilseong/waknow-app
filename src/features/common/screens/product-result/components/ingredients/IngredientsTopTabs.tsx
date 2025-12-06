import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  View,
  type GestureResponderEvent,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useTranslation } from 'react-i18next';
import { useUnistyles } from 'react-native-unistyles';
import { Text, Button } from '@/components';
import RiskSummary from '../RiskSummary';
import { IngredientItem } from './IngredientItem';
import { Ingredient, IngredientType } from './mockData';

type IngredientTab = 'all' | 'danger' | 'warning';

type IngredientsTopTabsProps = {
  ingredients: Ingredient[];
  isLoading?: boolean;
  error?: string | null;
  onRetry?: (event: GestureResponderEvent) => void;
};

const tabOptions: { key: IngredientTab; labelKey: string }[] = [
  { key: 'all', labelKey: 'result.ingredients.tabs.all' },
  { key: 'danger', labelKey: 'result.ingredients.tabs.allergy' },
  { key: 'warning', labelKey: 'result.ingredients.tabs.warning' },
];

const countByType = (items: Ingredient[], type: IngredientType) =>
  items.filter(item => item.type === type).length;

export const filterIngredients = (items: Ingredient[], tab: IngredientTab) => {
  if (tab === 'danger') {
    return items.filter(item => item.type === 'danger');
  }

  if (tab === 'warning') {
    return items.filter(item => item.type === 'warning');
  }

  return items;
};

const typePriority: Record<IngredientType, number> = {
  danger: 0,
  warning: 1,
  safe: 2,
};

export const sortIngredients = (items: Ingredient[]) =>
  [...items].sort((a, b) => {
    const diff = typePriority[a.type] - typePriority[b.type];
    if (diff !== 0) {
      return diff;
    }
    return a.name.localeCompare(b.name);
  });

export const IngredientsTopTabs = ({
  ingredients,
  isLoading = false,
  error = null,
  onRetry,
}: IngredientsTopTabsProps) => {
  const { t } = useTranslation();
  const { theme } = useUnistyles();
  const [activeTab, setActiveTab] = useState<IngredientTab>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const allergyCount = useMemo(
    () => countByType(ingredients, 'danger'),
    [ingredients],
  );
  const warningCount = useMemo(
    () => countByType(ingredients, 'warning'),
    [ingredients],
  );
  const sortedIngredients = useMemo(
    () => sortIngredients(ingredients),
    [ingredients],
  );
  const filteredIngredients = useMemo(
    () => filterIngredients(sortedIngredients, activeTab),
    [sortedIngredients, activeTab],
  );

  const handleToggle = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const renderList = () => {
    if (isLoading) {
      return (
        <View style={styles.stateCard} testID="ingredients-loading">
          <ActivityIndicator color={theme.colors.primary} />
          <Text muted style={styles.stateText}>
            {t('result.ingredients.loading')}
          </Text>
        </View>
      );
    }

    if (error) {
      return (
        <View
          style={[styles.stateCard, styles.errorCard]}
          testID="ingredients-error"
        >
          <Text color="danger" weight="semibold" style={styles.stateText}>
            {t('result.ingredients.error')}
          </Text>
          {onRetry && (
            <Button
              testID="ingredients-retry"
              title={t('common.retry')}
              variant="outline"
              size="sm"
              onPress={onRetry}
            />
          )}
        </View>
      );
    }

    if (!filteredIngredients.length) {
      return (
        <View style={styles.stateCard} testID="ingredients-empty">
          <Text muted style={styles.stateText}>
            {t('result.ingredients.empty')}
          </Text>
        </View>
      );
    }

    return filteredIngredients.map(item => (
      <IngredientItem
        key={item.id}
        name={item.name}
        type={item.type}
        description={item.reason}
        isExpanded={expandedId === item.id}
        onPress={() => handleToggle(item.id)}
      />
    ));
  };

  const header = (
    <View key="ingredients-header" style={styles.stickyHeader}>
      <RiskSummary allergyCount={allergyCount} warningCount={warningCount} />
      <View style={styles.tabRow}>
        {tabOptions.map(tab => {
          const isActive = tab.key === activeTab;

          return (
            <Pressable
              key={tab.key}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              testID={`ingredient-tab-${tab.key}`}
              onPress={() => {
                setActiveTab(tab.key);
                setExpandedId(null);
              }}
              style={[styles.tabButton, isActive && styles.activeTabButton]}
            >
              <Text
                weight="semibold"
                color={isActive ? 'primary' : 'secondary'}
              >
                {t(tab.labelKey)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );

  const content = (
    <View key="ingredients-content" style={styles.listContainer}>
      {renderList()}
    </View>
  );

  return [header, content];
};

const styles = StyleSheet.create(theme => ({
  stickyHeader: {
    backgroundColor: theme.colors.background,
    paddingVertical: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  tabRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  tabButton: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.card,
  },
  activeTabButton: {
    borderColor: theme.colors.primary,
  },
  listContainer: {
    paddingTop: theme.spacing.md,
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
  errorCard: {
    borderWidth: 1,
    borderColor: theme.colors.danger,
  },
}));

export type { IngredientTab };

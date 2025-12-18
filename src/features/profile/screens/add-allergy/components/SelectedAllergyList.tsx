import React from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { SelectedAllergyItem } from './shared/SelectedAllergyItem';
import { Text } from '@/components';
import { useTranslation } from 'react-i18next';

type SelectedAllergyListProps = {
  items: { id: string; label: string }[];
  onRemove: (id: string) => void;
};

export const SelectedAllergyList = ({
  items,
  onRemove,
}: SelectedAllergyListProps) => {
  const { t } = useTranslation();

  if (!items.length) {
    return (
      <View style={styles.emptyState}>
        <Text muted>{t('profile.addAllergy.selectedEmpty')}</Text>
      </View>
    );
  }

  return (
    <View style={styles.list}>
      {items.map(item => (
        <SelectedAllergyItem
          key={item.id}
          label={item.label}
          onRemove={() => onRemove(item.id)}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  list: {
    gap: theme.spacing.sm,
  },
  emptyState: {
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.card,
  },
}));

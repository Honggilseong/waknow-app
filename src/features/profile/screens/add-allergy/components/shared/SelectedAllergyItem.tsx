import React from 'react';
import { Pressable, View } from 'react-native';
import { XCircleIcon } from 'phosphor-react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from '@/components';
import { useTranslation } from 'react-i18next';

type SelectedAllergyItemProps = {
  label: string;
  onRemove: () => void;
};

export const SelectedAllergyItem = ({
  label,
  onRemove,
}: SelectedAllergyItemProps) => {
  const { t } = useTranslation();

  return (
    <View
      style={styles.container}
      testID="selected-allergy-item"
      accessibilityLabel={t('profile.addAllergy.remove', { label })}
    >
      <Text weight="semibold" style={styles.label}>
        {label}
      </Text>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('profile.addAllergy.remove', { label })}
        onPress={onRemove}
        style={styles.removeButton}
      >
        <XCircleIcon size={18} color="#4ade80" weight="fill" />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.primary + '60',
  },
  label: {
    color: theme.colors.textPrimary,
  },
  removeButton: {
    padding: theme.spacing.xs,
  },
}));

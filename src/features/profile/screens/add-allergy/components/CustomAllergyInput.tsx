import React from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '@/components';
import { useTranslation } from 'react-i18next';

type CustomAllergyInputProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
};

export const CustomAllergyInput = ({
  value,
  onChange,
  onSubmit,
}: CustomAllergyInputProps) => {
  const { theme } = useUnistyles();
  const { t } = useTranslation();

  const handleSubmit = () => {
    onSubmit();
  };

  return (
    <View style={styles.row}>
      <TextInput
        testID="custom-allergy-input"
        value={value}
        onChangeText={onChange}
        placeholder={t('profile.addAllergy.customPlaceholder')}
        placeholderTextColor={theme.colors.textSecondary}
        style={styles.input}
      />
      <Pressable
        testID="custom-allergy-submit"
        accessibilityRole="button"
        onPress={handleSubmit}
        style={styles.addButton}
      >
        <Text weight="semibold">{t('profile.addAllergy.customButton')}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  input: {
    flex: 1,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.card,
    color: theme.colors.textPrimary,
  },
  addButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
}));

import React from 'react';
import { TextInput, View } from 'react-native';
import { MagnifyingGlassIcon } from 'phosphor-react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useTranslation } from 'react-i18next';

type AllergySearchInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export const AllergySearchInput = ({
  value,
  onChange,
}: AllergySearchInputProps) => {
  const { theme } = useUnistyles();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <MagnifyingGlassIcon size={18} color={theme.colors.textSecondary} />
      <TextInput
        testID="allergy-search-input"
        value={value}
        onChangeText={onChange}
        placeholder={t('profile.addAllergy.searchPlaceholder')}
        placeholderTextColor={theme.colors.textSecondary}
        style={styles.input}
      />
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
  },
  input: {
    flex: 1,
    color: theme.colors.textPrimary,
  },
}));

import React from 'react';
import { Pressable, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useTranslation } from 'react-i18next';

import { Text } from '@/components/Text';

import { ScanLanguageOption } from '../constants/scanLanguages';

type Props = {
  selectedLanguage: ScanLanguageOption | null;
  onPressChange: () => void;
};

export const ScanLanguageSelector = ({
  selectedLanguage,
  onPressChange,
}: Props) => {
  const { theme } = useUnistyles();
  const { t } = useTranslation();

  const label = selectedLanguage
    ? t(selectedLanguage.translationKey)
    : t('scan.language.notSelected');
  const actionLabel = selectedLanguage
    ? t('scan.language.change')
    : t('scan.language.choose');

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityHint={t('scan.language.tapHint')}
      onPress={onPressChange}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border,
          opacity: pressed ? 0.96 : 1,
        },
      ]}
    >
      <View style={styles.headerRow}>
        <Text weight="semibold">{t('scan.language.cardTitle')}</Text>
        <Text weight="semibold" style={{ color: theme.colors.primary }}>
          {actionLabel}
        </Text>
      </View>

      <View
        style={[
          styles.languageChip,
          {
            backgroundColor: theme.colors.background,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <Text weight="semibold">{label}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    width: '100%',
    padding: theme.spacing.md,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    gap: theme.spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  languageChip: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radius.md,
    borderWidth: 1,
  },
}));

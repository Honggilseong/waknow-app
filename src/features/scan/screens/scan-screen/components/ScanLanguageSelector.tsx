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

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.card }]}>
      <View style={styles.textContainer}>
        <Text weight="semibold">{t('scan.language.cardTitle')}</Text>
        <Text color="secondary" size="sm" style={styles.description}>
          {selectedLanguage
            ? t('scan.language.cardSubtitle', { language: label })
            : t('scan.language.cardDescription')}
        </Text>
      </View>
      <Pressable
        onPress={onPressChange}
        style={({ pressed }) => [
          styles.changeButton,
          {
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.background,
            opacity: pressed ? 0.9 : 1,
          },
        ]}
      >
        <Text
          weight="semibold"
          style={{ color: theme.colors.primary }}
        >
          {selectedLanguage
            ? t('scan.language.change')
            : t('scan.language.choose')}
        </Text>
      </Pressable>

      <View style={styles.selectedPill}>
        <Text weight="semibold" size="sm">
          {label}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    width: '100%',
    padding: theme.spacing.md,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: theme.spacing.sm,
  },
  textContainer: {
    gap: 4,
  },
  description: {
    lineHeight: 20,
  },
  changeButton: {
    alignSelf: 'flex-start',
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.md,
    borderWidth: 1,
  },
  selectedPill: {
    alignSelf: 'flex-start',
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.background,
  },
}));

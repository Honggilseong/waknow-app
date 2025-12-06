import React, { useMemo } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import {
  CheckCircleIcon,
  GlobeHemisphereEastIcon,
  TranslateIcon,
  WarningCircleIcon,
} from 'phosphor-react-native';

import { Card, Text } from '@/components';
import { SupportedLanguage } from '../SettingsScreen';

type Props = {
  currentLanguage: SupportedLanguage;
  pendingLanguage: SupportedLanguage | null;
  onSelect: (language: SupportedLanguage) => void;
  status?: {
    type: 'success' | 'error';
    message: string;
  };
};

type LanguageOption = {
  id: SupportedLanguage;
  label: string;
  description: string;
  icon: 'translate' | 'globe';
};

export const LanguageSelector = ({
  currentLanguage,
  pendingLanguage,
  onSelect,
  status,
}: Props) => {
  const { t } = useTranslation();
  const { theme } = useUnistyles();

  const options = useMemo<LanguageOption[]>(
    () => [
      {
        id: 'ko',
        label: t('profile.settings.language.options.ko'),
        description: t('profile.settings.language.descriptions.ko'),
        icon: 'translate',
      },
      {
        id: 'en',
        label: t('profile.settings.language.options.en'),
        description: t('profile.settings.language.descriptions.en'),
        icon: 'globe',
      },
    ],
    [t],
  );

  const renderIcon = (icon: LanguageOption['icon'], selected: boolean) => {
    const color = selected ? theme.colors.primary : theme.colors.textSecondary;
    if (icon === 'globe') {
      return <GlobeHemisphereEastIcon size={18} color={color} weight="bold" />;
    }

    return <TranslateIcon size={18} color={color} weight="bold" />;
  };

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Text size="lg" weight="semibold">
          {t('profile.settings.language.title')}
        </Text>
        <Text size="sm" color="secondary" style={styles.subtitle}>
          {t('profile.settings.language.subtitle')}
        </Text>
      </View>

      <View style={styles.options}>
        {options.map(option => {
          const selected = currentLanguage === option.id;
          const isLoading = pendingLanguage === option.id;
          const disabled = Boolean(pendingLanguage);

          return (
            <Pressable
              key={option.id}
              accessibilityRole="button"
              disabled={disabled || selected}
              onPress={() => onSelect(option.id)}
              style={({ pressed }) => [
                styles.option,
                pressed && styles.pressed,
                selected && styles.optionSelected,
              ]}
            >
              <View
                style={[
                  styles.iconBox,
                  selected && styles.iconBoxSelected,
                ]}
              >
                {renderIcon(option.icon, selected)}
              </View>

              <View style={styles.optionText}>
                <Text weight="semibold">{option.label}</Text>
                <Text
                  size="sm"
                  color="secondary"
                  style={styles.optionDescription}
                >
                  {option.description}
                </Text>
              </View>

              {isLoading ? (
                <ActivityIndicator size="small" color={theme.colors.primary} />
              ) : selected ? (
                <CheckCircleIcon
                  size={18}
                  color={theme.colors.success}
                  weight="bold"
                />
              ) : null}
            </Pressable>
          );
        })}
      </View>

      {status ? (
        <View style={styles.status}>
          {status.type === 'error' ? (
            <WarningCircleIcon
              size={16}
              color={theme.colors.danger}
              weight="bold"
            />
          ) : (
            <CheckCircleIcon
              size={16}
              color={theme.colors.success}
              weight="bold"
            />
          )}
          <Text
            size="sm"
            color={status.type === 'error' ? 'danger' : 'success'}
            style={styles.statusText}
          >
            {status.message}
          </Text>
        </View>
      ) : null}
    </Card>
  );
};

const styles = StyleSheet.create(theme => ({
  card: {
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  header: {
    gap: theme.spacing.xs,
  },
  subtitle: {
    lineHeight: 20,
  },
  options: {
    gap: theme.spacing.sm,
  },
  option: {
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.background,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  optionSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primary + '12',
  },
  pressed: {
    opacity: 0.92,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: theme.colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxSelected: {
    backgroundColor: theme.colors.primary + '14',
  },
  optionText: {
    flex: 1,
    gap: 4,
  },
  optionDescription: {
    lineHeight: 18,
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    paddingVertical: theme.spacing.xs,
  },
  statusText: {
    lineHeight: 18,
  },
}));

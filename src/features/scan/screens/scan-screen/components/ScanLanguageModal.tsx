import React from 'react';
import {
  Modal,
  Pressable,
  View,
  ModalProps,
  GestureResponderEvent,
} from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useTranslation } from 'react-i18next';

import { Text } from '@/components/Text';

import { ScanLanguageId, ScanLanguageOption } from '../constants/scanLanguages';

type Props = {
  visible: boolean;
  selectedLanguageId: ScanLanguageId | null;
  options: ScanLanguageOption[];
  onSelect: (option: ScanLanguageOption, event?: GestureResponderEvent) => void;
} & Pick<ModalProps, 'onRequestClose'>;

export const ScanLanguageModal = ({
  visible,
  selectedLanguageId,
  options,
  onSelect,
  onRequestClose,
}: Props) => {
  const { theme } = useUnistyles();
  const { t } = useTranslation();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onRequestClose}
    >
      <View style={[styles.backdrop, { backgroundColor: 'rgba(0,0,0,0.45)' }]}>
        <View style={[styles.card, { backgroundColor: theme.colors.card }]}>
          <Text weight="bold" size="lg">
            {t('scan.language.modalTitle')}
          </Text>
          <Text color="secondary" size="sm" style={styles.description}>
            {t('scan.language.modalDescription')}
          </Text>

          <View style={styles.options}>
            {options.map(option => {
              const isSelected = option.id === selectedLanguageId;
              return (
                <Pressable
                  key={option.id}
                  onPress={event => onSelect(option, event)}
                  style={({ pressed }) => [
                    styles.option,
                    {
                      borderColor: isSelected
                        ? theme.colors.primary
                        : theme.colors.border,
                      backgroundColor: isSelected
                        ? theme.colors.primary + '10'
                        : theme.colors.background,
                      opacity: pressed ? 0.9 : 1,
                    },
                  ]}
                >
                  <Text weight="semibold">
                    {t(option.translationKey)}
                  </Text>
                  <Text color="secondary" size="sm">
                    {t('scan.language.optionHint')}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text color="secondary" size="sm">
            {t('scan.language.remember')}
          </Text>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create(theme => ({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },
  card: {
    gap: theme.spacing.md,
    paddingVertical: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.radius.lg,
  },
  description: {
    lineHeight: 20,
  },
  options: {
    gap: theme.spacing.sm,
  },
  option: {
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    gap: 4,
  },
}));

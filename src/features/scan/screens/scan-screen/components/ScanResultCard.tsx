import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Button, Text } from '@/components';

type Props = {
  recognizedText: string;
  isProcessing: boolean;
  error: string | null;
  onSubmit: () => void;
  isSubmitting: boolean;
};

export const ScanResultCard = ({
  recognizedText,
  isProcessing,
  error,
  onSubmit,
  isSubmitting,
}: Props) => {
  const { t } = useTranslation();
  const { theme } = useUnistyles();
  const hasText = Boolean(recognizedText);

  return (
    <View style={styles.ocrCard}>
      <Text weight="semibold">{t('scan.result.title')}</Text>
      <Text color="secondary" size="sm" style={styles.ocrDescription}>
        {t('scan.result.description')}
      </Text>

      <View style={styles.ocrBody}>
        {isProcessing ? (
          <View style={styles.processing}>
            <ActivityIndicator color={theme.colors.primary} />
            <Text color="secondary" style={styles.processingText}>
              {t('scan.result.processing')}
            </Text>
          </View>
        ) : error ? (
          <Text color="danger" style={styles.ocrPlaceholder}>
            {error}
          </Text>
        ) : hasText ? (
          <Text style={styles.ocrText}>{recognizedText}</Text>
        ) : (
          <Text color="secondary" style={styles.ocrPlaceholder}>
            {t('scan.result.empty')}
          </Text>
        )}
      </View>

      <Button
        title={isSubmitting ? t('scan.submitting') : t('scan.submit')}
        onPress={onSubmit}
        disabled={!hasText || isProcessing || isSubmitting}
      />
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  ocrCard: {
    width: '100%',
    gap: theme.spacing.xs,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.card,
  },
  ocrDescription: {
    textAlign: 'left',
  },
  ocrBody: {
    marginTop: theme.spacing.sm,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background,
    rowGap: theme.spacing.md,
  },
  processing: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  processingText: {
    color: theme.colors.textSecondary,
  },
  ocrText: {
    color: theme.colors.textPrimary,
    lineHeight: 22,
  },
  ocrPlaceholder: {
    color: theme.colors.textSecondary,
  },
}));

import React from 'react';
import { ActivityIndicator, Pressable, TextInput, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Button, Text } from '@/components';

const DISABLED_OPACITY = 0.5;
const PRESSED_OPACITY = 0.85;

type Props = {
  recognizedText: string;
  isProcessing: boolean;
  error: string | null;
  onSubmit: () => void;
  isSubmitting: boolean;
  isEditing: boolean;
  onToggleEditing: () => void;
  onChangeText: (value: string) => void;
};

export const ScanResultCard = ({
  recognizedText,
  isProcessing,
  error,
  onSubmit,
  isSubmitting,
  isEditing,
  onToggleEditing,
  onChangeText,
}: Props) => {
  const { t } = useTranslation();
  const { theme } = useUnistyles();
  const hasText = Boolean(recognizedText.trim());
  const disableSubmit = !hasText || isProcessing || isSubmitting;
  const disableEditing =
    isProcessing || isSubmitting || (!isEditing && !hasText);

  return (
    <View style={styles.ocrCard}>
      <View style={styles.headerRow}>
        <View style={styles.titleGroup}>
          <Text weight="semibold">{t('scan.result.title')}</Text>
        </View>
      </View>

      <View style={styles.ocrBody}>
        <View style={styles.bodyHeader}>
          <Text weight="semibold" size="sm">
            {t('scan.result.bodyTitle')}
          </Text>

          <Pressable
            onPress={onToggleEditing}
            disabled={disableEditing}
            hitSlop={8}
            style={({ pressed }) => [
              styles.editButton,
              {
                opacity: disableEditing
                  ? DISABLED_OPACITY
                  : pressed
                  ? PRESSED_OPACITY
                  : 1,
              },
            ]}
          >
            <Text weight="semibold" style={{ color: theme.colors.primary }}>
              {isEditing ? t('scan.result.saveEdits') : t('scan.result.edit')}
            </Text>
          </Pressable>
        </View>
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
        ) : isEditing ? (
          <TextInput
            value={recognizedText}
            onChangeText={onChangeText}
            multiline
            textAlignVertical="top"
            placeholder={t('scan.result.editPlaceholder')}
            placeholderTextColor={theme.colors.textSecondary}
            style={[styles.ocrTextInput, { color: theme.colors.textPrimary }]}
          />
        ) : hasText ? (
          <>
            <Button
              title={isSubmitting ? t('scan.submitting') : t('scan.submit')}
              onPress={onSubmit}
              disabled={disableSubmit}
              size="md"
              style={[
                styles.primaryAction,
                disableSubmit && { opacity: DISABLED_OPACITY },
              ]}
            />

            <Text style={styles.ocrText}>{recognizedText}</Text>
          </>
        ) : (
          <Text color="secondary" style={styles.ocrPlaceholder}>
            {t('scan.result.empty')}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  ocrCard: {
    width: '100%',
    gap: theme.spacing.sm,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.card,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  titleGroup: {
    flex: 1,
    gap: theme.spacing.xs,
  },
  ocrDescription: {
    textAlign: 'left',
  },
  primaryAction: {
    alignSelf: 'stretch',
    minWidth: '100%',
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
  bodyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  editHint: {
    lineHeight: 20,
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
  ocrTextInput: {
    minHeight: theme.spacing.xl * 7,
    maxHeight: theme.spacing.xl * 16,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.card,
    lineHeight: 22,
  },
  ocrPlaceholder: {
    color: theme.colors.textSecondary,
  },
  editButton: {
    paddingHorizontal: theme.spacing.xs,
    paddingVertical: theme.spacing.xs,
  },
}));

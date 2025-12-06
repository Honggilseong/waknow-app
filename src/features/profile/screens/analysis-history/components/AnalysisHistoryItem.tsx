import { Pressable, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text, Card } from '@/components';
import { useTranslation } from 'react-i18next';
import { AnalysisSession } from '@/features/profile/api/analysisHistoryApi';

type Props = {
  item: AnalysisSession;
  onPress?: (id: string) => void;
};

const formatDate = (value: string | null, fallback: string) => {
  if (!value) return fallback;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return fallback;
  }
  return new Intl.DateTimeFormat('default', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
};

export const AnalysisHistoryItem = ({ item, onPress }: Props) => {
  const { t } = useTranslation();
  const createdAtLabel = t('profile.history.createdAt', {
    date: formatDate(item.created_at, t('common.unknown', { defaultValue: '' })),
  });

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onPress?.(item.id)}
      style={({ pressed }) => [{ opacity: pressed ? 0.92 : 1 }]}
    >
      <Card style={styles.card}>
        <View style={styles.row}>
          <Text weight="bold" size="lg" numberOfLines={1}>
            {item.product_name || '-'}
          </Text>
          {typeof item.score === 'number' && (
            <Text weight="bold" color="success">
              {item.score}
            </Text>
          )}
        </View>

        <Text color="secondary" size="sm">
          {createdAtLabel}
        </Text>

        <View style={styles.countRow}>
          <Text size="sm" weight="semibold" color="danger">
            {t('result.summary.allergy', { count: item.allergy_count ?? 0 })}
          </Text>
          <Text size="sm" weight="semibold" color="warning">
            {t('result.summary.warning', { count: item.warning_count ?? 0 })}
          </Text>
        </View>
      </Card>
    </Pressable>
  );
};

const styles = StyleSheet.create(theme => ({
  card: {
    gap: theme.spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  countRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
}));

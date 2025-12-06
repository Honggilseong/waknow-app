import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useTranslation } from 'react-i18next';

import { Text } from '@/components/Text';
import { Card } from '@/components';
import { ProgressBar } from './ProgressBar';

export const ScoreCard = ({ score }: { score: number }) => {
  const { t } = useTranslation();

  return (
    <View>
      <Card style={styles.card}>
        <View style={styles.headerRow}>
          <Text size="lg" weight="bold">
            {t('result.score.title')}
          </Text>

          <View style={styles.scoreWrap}>
            <Text size="2xl" weight="bold" color="success">
              {score}
            </Text>
            <Text size="lg">/100</Text>
          </View>
        </View>

        <ProgressBar value={score} />

        <Text size="sm" muted style={styles.description}>
          {t('result.score.description', { score })}
        </Text>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  card: {
    marginBottom: theme.spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scoreWrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: theme.spacing.xs,
  },
  description: {
    marginTop: theme.spacing.sm,
    textAlign: 'center',
  },
}));

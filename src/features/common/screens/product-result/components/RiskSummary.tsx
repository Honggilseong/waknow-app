import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native-unistyles';
import { Badge } from './Badge';

type RiskSummaryProps = {
  allergyCount: number;
  warningCount: number;
};

const RiskSummary = ({ allergyCount, warningCount }: RiskSummaryProps) => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Badge
        type="danger"
        label={t('result.summary.allergy', { count: allergyCount })}
      />
      <Badge
        type="warning"
        label={t('result.summary.warning', { count: warningCount })}
      />
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flexDirection: 'row',
    columnGap: theme.spacing.sm,
  },
}));

export default RiskSummary;

import React from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { CheckCircleIcon } from 'phosphor-react-native';

import { Text } from '@/components';

type Props = {
  items: string[];
};

export const PremiumFeatureList = ({ items }: Props) => {
  const { theme } = useUnistyles();

  return (
    <View style={styles.container}>
      {items.map(item => (
        <View key={item} style={styles.row}>
          <CheckCircleIcon
            size={18}
            color={theme.colors.primary}
            weight="fill"
          />
          <Text style={styles.text}>{item}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    gap: theme.spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  text: {
    flex: 1,
  },
}));

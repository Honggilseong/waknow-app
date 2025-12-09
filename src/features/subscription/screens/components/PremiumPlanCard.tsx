import React from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { CrownIcon } from 'phosphor-react-native';

import { Button, Card, Text } from '@/components';

type Props = {
  localPrice: string;
  usdPrice: string;
  descriptionLines: string[];
  ctaLabel: string;
  onSubscribe: () => void;
  disabled?: boolean;
};

export const PremiumPlanCard = ({
  localPrice,
  usdPrice,
  descriptionLines,
  ctaLabel,
  onSubscribe,
  disabled,
}: Props) => {
  const { theme } = useUnistyles();

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconBox}>
          <CrownIcon size={24} color={theme.colors.primary} weight="fill" />
        </View>

        <View style={styles.priceArea}>
          <Text size="2xl" weight="bold">
            {localPrice}
          </Text>
          <Text color="secondary" weight="medium">
            {usdPrice}
          </Text>
        </View>
      </View>

      <View style={styles.description}>
        {descriptionLines.map(line => (
          <Text key={line} color="secondary" size="sm">
            {line}
          </Text>
        ))}
      </View>

      <Button
        title={ctaLabel}
        onPress={onSubscribe}
        disabled={disabled}
        style={styles.button}
      />
    </Card>
  );
};

const styles = StyleSheet.create(theme => ({
  card: {
    gap: theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
  },
  priceArea: {
    flex: 1,
    gap: 4,
  },
  description: {
    gap: 4,
  },
  button: {
    marginTop: theme.spacing.sm,
  },
}));

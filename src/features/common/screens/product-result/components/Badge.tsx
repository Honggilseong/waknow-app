import React from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from '@/components/Text';
import { WarningCircleIcon, WarningIcon } from 'phosphor-react-native';

type BadgeType = 'danger' | 'warning';

export const Badge = ({ type, label }: { type: BadgeType; label: string }) => {
  const Icon = type === 'danger' ? WarningCircleIcon : WarningIcon;
  const color = type === 'danger' ? '#cd3b30' : '#e78b05';

  return (
    <View style={styles.container(type)}>
      <Icon size={16} color={color} weight="fill" style={styles.icon} />
      <Text size="sm" weight="semibold" style={styles.text(color)}>
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  container: (type: BadgeType) => ({
    flex: 1,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: type === 'danger' ? '#4d2422' : '#523d24',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  }),
  text: (color: string) => ({
    color,
  }),
  icon: {
    marginRight: 4,
  },
}));

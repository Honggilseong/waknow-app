import React from 'react';
import { Pressable, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from '@/components/Text';
import {
  ArrowRightIcon,
  ArrowCounterClockwiseIcon,
  FlaskIcon,
  GearSixIcon,
} from 'phosphor-react-native';

type Props = {
  icon: 'ArrowCounterClockwiseIcon' | 'FlaskIcon' | 'GearSixIcon';
  title: string;
  description: string;
  onPress?: () => void;
};

const icons = {
  ArrowCounterClockwiseIcon,
  FlaskIcon,
  GearSixIcon,
};

const MenuItem = ({ icon, title, description, onPress }: Props) => {
  const Icon = icons[icon];

  return (
    <Pressable
      accessibilityRole="button"
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
        !onPress && styles.disabled,
      ]}
    >
      <View style={styles.iconBox}>
        <Icon size={20} weight="bold" color="#4ade80" />
      </View>

      <View style={styles.textBox}>
        <Text size="lg" weight="semibold">
          {title}
        </Text>
        <Text size="sm" style={styles.descText}>
          {description}
        </Text>
      </View>

      <ArrowRightIcon size={20} color="#aaa" />
    </Pressable>
  );
};

export default MenuItem;

const styles = StyleSheet.create(theme => ({
  container: {
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.card,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.6,
  },

  iconBox: {
    width: 40,
    height: 40,
    borderRadius: theme.radius.md,
    backgroundColor: '#0F1C2B',
    alignItems: 'center',
    justifyContent: 'center',
  },

  textBox: {
    flex: 1,
  },

  descText: {
    marginTop: 2,
    color: theme.colors.textSecondary,
  },
}));

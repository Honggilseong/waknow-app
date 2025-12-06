import React from 'react';
import { Pressable, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { IconProps } from 'phosphor-react-native';

import { Text } from '@/components/Text';

interface Props {
  title: string;
  description: string;
  icon: React.ComponentType<IconProps>;
  onPress: () => void;
}

export const ScanActionSheetOption = ({
  title,
  description,
  icon: Icon,
  onPress,
}: Props) => {
  const { theme } = useUnistyles();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.option,
        pressed && { opacity: 0.8, backgroundColor: theme.colors.border },
      ]}
      accessibilityRole="button"
    >
      <View style={styles.iconContainer}>
        <Icon size={20} color={theme.colors.primary} weight="fill" />
      </View>
      <View style={styles.textContainer}>
        <Text weight="semibold">{title}</Text>
        <Text size="sm" color="secondary" style={styles.description}>
          {description}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create(theme => ({
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.card,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
  },
  textContainer: {
    flex: 1,
    gap: 4,
  },
  description: {
    lineHeight: 18,
  },
}));

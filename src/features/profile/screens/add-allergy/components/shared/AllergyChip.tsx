import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

type AllergyChipProps = {
  label: string;
  icon?: string;
  isSelected?: boolean;
  onPress: () => void;
  testID?: string;
};

export const AllergyChip = ({
  label,
  icon,
  isSelected = false,
  onPress,
  testID,
}: AllergyChipProps) => {
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: isSelected }}
      style={[styles.chip, isSelected && styles.selectedChip]}
    >
      <View style={styles.content}>
        {icon ? <Text style={styles.icon}>{icon}</Text> : null}
        <Text style={[styles.label, isSelected && styles.selectedLabel]}>
          {label}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create(theme => ({
  chip: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  selectedChip: {
    backgroundColor: theme.colors.primary + '20',
    borderColor: theme.colors.primary,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  icon: {
    fontSize: 14,
  },
  label: {
    color: theme.colors.textPrimary,
    fontWeight: '600',
  },
  selectedLabel: {
    color: theme.colors.primary,
  },
}));

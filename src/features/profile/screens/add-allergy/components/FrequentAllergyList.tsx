import React from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { AllergyChip } from './shared/AllergyChip';

export type AllergyOption = {
  id: string;
  label: string;
  icon?: string;
};

type FrequentAllergyListProps = {
  options: AllergyOption[];
  selected: string[];
  onToggle: (label: string) => void;
};

export const FrequentAllergyList = ({
  options,
  selected,
  onToggle,
}: FrequentAllergyListProps) => {
  return (
    <View style={styles.chipGrid}>
      {options.map(option => {
        const isSelected = selected.includes(option.label);

        return (
          <AllergyChip
            key={option.id}
            label={option.label}
            icon={option.icon}
            isSelected={isSelected}
            onPress={() => onToggle(option.label)}
            testID={`frequent-allergy-${option.id}`}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
}));

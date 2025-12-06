import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Button, Header, ScrollView, Text } from '@/components';
import { AllergySearchInput } from './components/AllergySearchInput';
import {
  AllergyOption,
  FrequentAllergyList,
} from './components/FrequentAllergyList';
import { SelectedAllergyList } from './components/SelectedAllergyList';
import { CustomAllergyInput } from './components/CustomAllergyInput';
import { useTranslation } from 'react-i18next';

const baseAllergyOptions: Omit<AllergyOption, 'label'>[] = [
  { id: 'egg', icon: '🥚' },
  { id: 'milk', icon: '🥛' },
  { id: 'peanut', icon: '🥜' },
  { id: 'wheat', icon: '🌾' },
  { id: 'potato', icon: '🥔' },
  { id: 'shellfish', icon: '🦐' },
  { id: 'soy', icon: '🌱' },
  { id: 'fish', icon: '🐟' },
  { id: 'sesame', icon: '🌸' },
  { id: 'buckwheat', icon: '🌰' },
];

const defaultSelectedIds = ['egg', 'wheat'] as const;

const normalizeText = (value: string) => value.trim().toLowerCase();

const AddAllergyScreen = () => {
  const { t } = useTranslation();

  const translatedOptions = useMemo<AllergyOption[]>(
    () =>
      baseAllergyOptions.map(option => ({
        ...option,
        label: t(`profile.addAllergy.options.${option.id}`),
      })),
    [t],
  );

  const defaultSelected = useMemo(
    () => defaultSelectedIds.map(id => t(`profile.addAllergy.options.${id}`)),
    [t],
  );

  const [searchTerm, setSearchTerm] = useState('');
  const [customAllergy, setCustomAllergy] = useState('');
  const [selectedAllergies, setSelectedAllergies] =
    useState<string[]>(defaultSelected);

  const filteredOptions = useMemo(() => {
    const query = normalizeText(searchTerm);
    if (!query) {
      return translatedOptions;
    }

    return translatedOptions.filter(option =>
      option.label.toLowerCase().includes(query),
    );
  }, [searchTerm, translatedOptions]);

  const handleAddAllergy = (label: string) => {
    const nextLabel = label.trim();

    if (!nextLabel) {
      return;
    }

    setSelectedAllergies(prev => {
      const exists = prev.some(
        item => normalizeText(item) === normalizeText(nextLabel),
      );

      if (exists) {
        return prev;
      }

      return [...prev, nextLabel];
    });
    setCustomAllergy('');
  };

  const handleRemoveAllergy = (label: string) => {
    const normalized = normalizeText(label);
    setSelectedAllergies(prev =>
      prev.filter(item => normalizeText(item) !== normalized),
    );
  };

  const handleToggleAllergy = (label: string) => {
    const normalized = normalizeText(label);
    const exists = selectedAllergies.some(
      item => normalizeText(item) === normalized,
    );

    if (exists) {
      handleRemoveAllergy(label);
      return;
    }

    handleAddAllergy(label);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Header
        title={t('profile.addAllergy.title')}
        showBackButton
      />

      <AllergySearchInput value={searchTerm} onChange={setSearchTerm} />

      <View style={styles.section}>
        <Text weight="semibold" style={styles.sectionTitle}>
          {t('profile.addAllergy.frequent')}
        </Text>
        <FrequentAllergyList
          options={filteredOptions}
          selected={selectedAllergies}
          onToggle={handleToggleAllergy}
        />
      </View>

      <View style={styles.section}>
        <Text weight="semibold" style={styles.sectionTitle}>
          {t('profile.addAllergy.selected')}
        </Text>
        <SelectedAllergyList
          items={selectedAllergies}
          onRemove={handleRemoveAllergy}
        />
      </View>

      <View style={styles.section}>
        <Text weight="semibold" style={styles.sectionTitle}>
          {t('profile.addAllergy.customPrompt')}
        </Text>
        <CustomAllergyInput
          value={customAllergy}
          onChange={setCustomAllergy}
          onSubmit={() => handleAddAllergy(customAllergy)}
        />
      </View>

      <Button title={t('profile.addAllergy.submit')} style={styles.ctaButton} />
    </ScrollView>
  );
};

export default AddAllergyScreen;

const styles = StyleSheet.create(theme => ({
  container: {
    padding: theme.spacing.lg,
    gap: theme.spacing.lg,
  },
  title: {
    marginBottom: theme.spacing.xs,
  },
  section: {
    gap: theme.spacing.sm,
  },
  sectionTitle: {
    color: theme.colors.textSecondary,
  },
  ctaButton: {
    marginTop: theme.spacing.md,
  },
}));

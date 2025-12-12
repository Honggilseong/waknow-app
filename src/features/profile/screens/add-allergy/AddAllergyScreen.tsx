import React, { useEffect, useMemo, useState } from 'react';
import { Alert, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Button, Header, ScrollView, Text } from '@/components';
import { AllergySearchInput } from './components/AllergySearchInput';
import {
  AllergyOption,
  FrequentAllergyList,
} from './components/FrequentAllergyList';
import { SelectedAllergyList } from './components/SelectedAllergyList';
import { useTranslation } from 'react-i18next';
import { useAllergyOptionsQuery } from '@/features/profile/hooks/useAllergyOptionsQuery';
import { useUserAllergiesQuery } from '@/features/profile/hooks/useUserAllergiesQuery';
import { useUpsertUserAllergiesMutation } from '@/features/profile/hooks/useUpsertUserAllergiesMutation';
import { useAuthSession } from '@/features/auth/hooks/useAuthSession';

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

const normalizeText = (value: string) => value.trim().toLowerCase();
const areSetsEqual = (a: string[], b: string[]) => {
  if (a.length !== b.length) {
    return false;
  }
  const setB = new Set(b);
  return a.every(item => setB.has(item));
};

const baseIconMap = baseAllergyOptions.reduce<Record<string, string | undefined>>(
  (acc, item) => {
    acc[item.id] = item.icon;
    return acc;
  },
  {},
);

const AddAllergyScreen = () => {
  const { t } = useTranslation();
  const { session, isLoading: isSessionLoading } = useAuthSession();
  const userId = session?.user.id;

  const {
    data: optionCodes,
    isLoading: isOptionsLoading,
    isError: isOptionsError,
    refetch: refetchOptions,
  } = useAllergyOptionsQuery();
  const {
    data: userAllergies,
    isLoading: isUserAllergiesLoading,
    isError: isUserAllergiesError,
    refetch: refetchUserAllergies,
  } = useUserAllergiesQuery(userId);
  const {
    mutateAsync: upsertUserAllergies,
    isLoading: isSaving,
  } = useUpsertUserAllergiesMutation(userId);

  const resolvedOptionIds = useMemo(
    () =>
      optionCodes && optionCodes.length
        ? optionCodes
        : baseAllergyOptions.map(option => option.id),
    [optionCodes],
  );

  const translatedOptions = useMemo<AllergyOption[]>(
    () =>
      resolvedOptionIds.map(id => ({
        id,
        label: t(`profile.addAllergy.options.${id}`, { defaultValue: id }),
        icon: baseIconMap[id],
      })),
    [resolvedOptionIds, t],
  );

  const optionMap = useMemo(
    () => new Map(translatedOptions.map(option => [option.id, option])),
    [translatedOptions],
  );

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAllergies, setSelectedAllergies] = useState<string[]>([]);

  useEffect(() => {
    if (!userAllergies) {
      return;
    }

    setSelectedAllergies(prev =>
      areSetsEqual(prev, userAllergies) ? prev : userAllergies,
    );
  }, [userAllergies]);

  const filteredOptions = useMemo(() => {
    const query = normalizeText(searchTerm);
    if (!query) {
      return translatedOptions;
    }

    return translatedOptions.filter(option =>
      option.label.toLowerCase().includes(query),
    );
  }, [searchTerm, translatedOptions]);

  const selectedOptions = useMemo(
    () =>
      selectedAllergies.map(id => {
        const option = optionMap.get(id);
        if (option) {
          return option;
        }

        return {
          id,
          label: id,
        };
      }),
    [optionMap, selectedAllergies],
  );

  const hasChanges = useMemo(() => {
    if (!userAllergies) {
      return false;
    }

    return !areSetsEqual(userAllergies, selectedAllergies);
  }, [selectedAllergies, userAllergies]);

  const handleToggleAllergy = (id: string) => {
    setSelectedAllergies(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      }
      return [...prev, id];
    });
  };

  const handleRemoveAllergy = (id: string) => {
    setSelectedAllergies(prev => prev.filter(item => item !== id));
  };

  const handleSubmit = async () => {
    if (!userId || !hasChanges || isSaving) {
      return;
    }

    try {
      await upsertUserAllergies(selectedAllergies);
      Alert.alert(t('profile.addAllergy.saveSuccess'));
    } catch (error) {
      Alert.alert(t('profile.addAllergy.saveError'));
    }
  };

  const handleRetry = () => {
    refetchOptions();
    if (userId) {
      refetchUserAllergies();
    }
  };

  const isLoading =
    isSessionLoading || isOptionsLoading || isUserAllergiesLoading;
  const hasError = isOptionsError || isUserAllergiesError;
  const isDisabled = !userId || isLoading || isSaving || !hasChanges;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Header title={t('profile.addAllergy.title')} showBackButton />

      {!userId && !isSessionLoading ? (
        <Text muted>{t('profile.addAllergy.unauthenticated')}</Text>
      ) : null}

      {isLoading ? (
        <Text muted>{t('profile.addAllergy.loading')}</Text>
      ) : null}

      {hasError ? (
        <View style={styles.section}>
          <Text color="secondary">{t('profile.addAllergy.loadError')}</Text>
          <Button
            title={t('profile.addAllergy.retry')}
            variant="outline"
            onPress={handleRetry}
          />
        </View>
      ) : null}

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
          items={selectedOptions}
          onRemove={handleRemoveAllergy}
        />
      </View>

      <Button
        title={
          isSaving
            ? t('profile.addAllergy.saving')
            : t('profile.addAllergy.submit')
        }
        style={styles.ctaButton}
        onPress={handleSubmit}
        disabled={isDisabled}
        variant="solid"
      />
    </ScrollView>
  );
};

export default AddAllergyScreen;

const styles = StyleSheet.create(theme => ({
  container: {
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

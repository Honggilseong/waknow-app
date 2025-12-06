import React from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import MenuItem from './MenuItem';
import { useTranslation } from 'react-i18next';
import { useAppNavigation } from '@/navigation/hooks';

const MenuList = () => {
  const navigation = useAppNavigation();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <MenuItem
        icon="ArrowCounterClockwiseIcon"
        title={t('profile.menu.historyTitle')}
        description={t('profile.menu.historyDescription')}
        onPress={() => navigation.push('AnalysisHistoryScreen')}
      />

      <MenuItem
        icon="FlaskIcon"
        title={t('profile.menu.allergyTitle')}
        description={t('profile.menu.allergyDescription')}
        onPress={() => navigation.push('AddAllergyScreen')}
      />

      <MenuItem
        icon="GearSixIcon"
        title={t('profile.menu.settingsTitle')}
        description={t('profile.menu.settingsDescription')}
        onPress={() => navigation.push('SettingsScreen')}
      />
    </View>
  );
};

export default MenuList;

const styles = StyleSheet.create(theme => ({
  container: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
}));

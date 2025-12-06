import React, { useMemo, useState } from 'react';
import { Alert, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useTranslation } from 'react-i18next';

import { Header, ScrollView } from '@/components';
import { LanguageSelector } from './components/LanguageSelector';
import { LogoutCard } from './components/LogoutCard';
import { supabase } from '@/libs/supabase';

export type SupportedLanguage = 'en' | 'ko';

const normalizeLanguage = (language?: string): SupportedLanguage =>
  language?.startsWith('ko') ? 'ko' : 'en';

const SettingsScreen = () => {
  const { t, i18n } = useTranslation();
  const [pendingLanguage, setPendingLanguage] =
    useState<SupportedLanguage | null>(null);
  const [languageStatus, setLanguageStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const currentLanguage = useMemo(
    () => normalizeLanguage(i18n.language),
    [i18n.language],
  );

  const handleChangeLanguage = async (nextLanguage: SupportedLanguage) => {
    if (nextLanguage === currentLanguage || pendingLanguage) {
      return;
    }

    setPendingLanguage(nextLanguage);
    setLanguageStatus(null);

    try {
      await i18n.changeLanguage(nextLanguage);
      setLanguageStatus({
        type: 'success',
        message: t('profile.settings.language.applied', {
          language: t(`profile.settings.language.options.${nextLanguage}`),
        }),
      });
    } catch (error) {
      setLanguageStatus({
        type: 'error',
        message: t('profile.settings.language.error'),
      });
    } finally {
      setPendingLanguage(null);
    }
  };

  const handleLogout = async () => {
    setIsSigningOut(true);

    try {
      await supabase.auth.signOut();
    } catch (error) {
      Alert.alert(
        t('profile.settings.logout.errorTitle'),
        t('profile.settings.logout.errorMessage'),
      );
    } finally {
      setIsSigningOut(false);
    }
  };

  const confirmLogout = () => {
    Alert.alert(
      t('profile.settings.logout.confirmTitle'),
      t('profile.settings.logout.confirmMessage'),
      [
        { text: t('profile.settings.logout.cancel'), style: 'cancel' },
        {
          text: t('profile.settings.logout.button'),
          style: 'destructive',
          onPress: handleLogout,
        },
      ],
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Header title={t('profile.settings.title')} showBackButton />

      <LanguageSelector
        currentLanguage={currentLanguage}
        pendingLanguage={pendingLanguage}
        onSelect={handleChangeLanguage}
        status={languageStatus ?? undefined}
      />

      <LogoutCard
        onLogoutPress={confirmLogout}
        isLoading={isSigningOut}
        title={t('profile.settings.logout.title')}
        description={t('profile.settings.logout.description')}
        buttonLabel={
          isSigningOut
            ? t('profile.settings.logout.loading')
            : t('profile.settings.logout.button')
        }
      />

      <View style={styles.footerSpacing} />
    </ScrollView>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create(theme => ({
  container: {
    padding: theme.spacing.lg,
    gap: theme.spacing.lg,
  },
  footerSpacing: {
    height: theme.spacing.lg,
  },
}));

import React, { useMemo } from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useTranslation } from 'react-i18next';
import { BellSimpleRingingIcon, UserIcon } from 'phosphor-react-native';

import { Text } from '@/components';
import { useAuthSession } from '@/features/auth/hooks/useAuthSession';

export const HomeHero = () => {
  const { t } = useTranslation();
  const { theme } = useUnistyles();
  const { session } = useAuthSession();

  const displayName = useMemo(() => {
    const email = session?.user?.email;
    if (email) {
      const [name] = email.split('@');
      if (name) {
        return name;
      }
    }
    return t('home.defaultName');
  }, [session?.user?.email, t]);

  return (
    <View style={styles.hero}>
      <View style={styles.avatar}>
        <UserIcon size={28} color={theme.colors.primary} weight="fill" />
      </View>

      <View style={styles.heroText}>
        <Text size="xl" weight="bold">
          {t('home.greeting', { name: displayName })}
        </Text>
        <Text size="sm" weight="medium" color="secondary">
          {t('home.subtitle')}
        </Text>
      </View>

      <View style={styles.badge}>
        <BellSimpleRingingIcon
          size={22}
          color={theme.colors.textSecondary}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: theme.colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroText: {
    flex: 1,
    gap: 4,
  },
  badge: {
    padding: theme.spacing.sm,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.card,
  },
}));

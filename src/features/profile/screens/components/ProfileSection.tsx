import { View, Image } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from '@/components/Text';
import { useTranslation } from 'react-i18next';
import { useAuthSession } from '@/features/auth/hooks/useAuthSession';

const ProfileSection = () => {
  const { t } = useTranslation();
  const { session } = useAuthSession();
  const userName = session?.user.email || '';
  return (
    <View style={styles.container}>
      <View style={styles.textBox}>
        <Text size="xl" weight="bold">
          {t('profile.section.greeting', { name: userName })}
        </Text>
        {/* <Text size="sm" style={styles.subText} weight="medium">
          {t('profile.section.allergyCount', { count: allergyCount })}
        </Text> */}
      </View>
    </View>
  );
};

export default ProfileSection;

const styles = StyleSheet.create(theme => ({
  container: {
    padding: theme.spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  textBox: {
    flex: 1,
  },
  subText: {
    marginTop: theme.spacing.xs,
    color: theme.colors.primary,
  },
}));

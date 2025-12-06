import { Pressable, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from '@/components/Text';
import {
  ArrowDownIcon,
  WarningCircleIcon,
  WarningIcon,
} from 'phosphor-react-native';
import { useTranslation } from 'react-i18next';
import { IngredientType } from './mockData';

export const IngredientItem = ({
  name,
  type,
  description,
  isExpanded,
  onPress,
}: {
  name: string;
  type: IngredientType;
  description?: string | null;
  isExpanded: boolean;
  onPress: () => void;
}) => {
  const { t } = useTranslation();
  const badgeLabel =
    type === 'safe'
      ? t('result.ingredients.badges.safe')
      : type === 'danger'
      ? t('result.ingredients.badges.allergy')
      : t('result.ingredients.badges.warning');
  const detailText = description?.trim() || t('result.ingredients.detailEmpty');

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ expanded: isExpanded }}
      onPress={onPress}
      style={[styles.container, isExpanded && styles.containerExpanded]}
    >
      <View style={styles.row}>
        <View style={styles.badge(type)}>
          {type === 'danger' && (
            <WarningCircleIcon size={14} color="#fff" weight="fill" />
          )}
          {type !== 'danger' && (
            <WarningIcon size={14} color="#fff" weight="fill" />
          )}

          <Text size="sm" weight="semibold" style={styles.badgeText}>
            {badgeLabel}
          </Text>
        </View>

        <Text size="lg" weight="medium" style={styles.name}>
          {name}
        </Text>

        <View style={styles.arrow(isExpanded)}>
          <ArrowDownIcon size={18} color="#ccc" />
        </View>
      </View>

      {isExpanded && (
        <Text size="sm" color="secondary" style={styles.detail}>
          {detailText}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    padding: theme.spacing.md,
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    marginBottom: theme.spacing.sm,
    gap: theme.spacing.sm,
  },
  containerExpanded: {
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },

  badge: (type: IngredientType) => ({
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    backgroundColor:
      type === 'danger'
        ? theme.colors.danger
        : type === 'warning'
        ? theme.colors.warning
        : theme.colors.success,
  }),

  badgeText: {
    color: '#fff',
  },

  name: {
    flex: 1,
    marginLeft: theme.spacing.sm,
    color: theme.colors.textPrimary,
  },
  arrow: (expanded: boolean) => ({
    transform: [
      {
        rotate: expanded ? '180deg' : '0deg',
      },
    ],
  }),
  detail: {
    lineHeight: 20,
  },
}));

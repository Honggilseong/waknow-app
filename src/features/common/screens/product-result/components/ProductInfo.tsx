import { Card, Text } from '@/components';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

const ProductInfo = ({ name }: { name: string }) => {
  const { t } = useTranslation();

  return (
    <Card style={styles.container}>
      <View style={styles.textBox}>
        <Text size="lg" muted>
          {t('result.productName')}
        </Text>
        <Text weight="bold" size="xl">
          {name}
        </Text>
      </View>
      <View style={styles.imagePlaceholder} />
    </Card>
  );
};

export default ProductInfo;

const styles = StyleSheet.create(theme => ({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.xl,
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  textBox: { gap: theme.spacing.xs },
  imagePlaceholder: {
    width: 120,
    minHeight: 120,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.card,
  },
}));

import { Text as RNText, TextProps } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Typography, TypographySizes } from '@/theme/typography';

type FontWeight = 'regular' | 'medium' | 'semibold' | 'bold';
type ColorVariant = 'primary' | 'secondary' | 'muted' | 'danger' | 'success';

interface Props extends TextProps {
  size?: TypographySizes;
  weight?: FontWeight;
  color?: ColorVariant;
  muted?: boolean;
}

export function Text({
  size = 'base',
  weight = 'regular',
  color = 'primary',
  muted = false,
  style,
  ...rest
}: Props) {
  return (
    <RNText
      {...rest}
      style={[
        styles.base,
        styles.fontSize(size),
        styles.weight(weight),
        styles.color(color),
        muted && styles.muted,
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  base: {
    color: theme.colors.textPrimary,
  },

  // --------------------------
  // FONT SIZE
  // --------------------------
  fontSize: (size: TypographySizes) => ({
    fontSize: Typography[size] * rt.fontScale,
  }),

  // --------------------------
  // FONT WEIGHT
  // --------------------------
  weight: (w: FontWeight) => ({
    fontWeight:
      w === 'regular'
        ? '400'
        : w === 'medium'
        ? '500'
        : w === 'semibold'
        ? '600'
        : '700',
  }),

  // --------------------------
  // COLOR VARIANTS
  // --------------------------
  color: (c: ColorVariant) => ({
    color:
      c === 'primary'
        ? theme.colors.textPrimary
        : c === 'secondary'
        ? theme.colors.textSecondary
        : c === 'muted'
        ? theme.colors.textPrimary + '80' // opacity 적용 50%
        : c === 'danger'
        ? theme.colors.danger
        : theme.colors.success,
  }),

  // --------------------------
  // MUTED (더 옅게)
  // --------------------------
  muted: {
    opacity: 0.6,
  },
}));

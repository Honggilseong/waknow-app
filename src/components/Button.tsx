import { Pressable, Text, PressableProps } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

interface ButtonProps extends PressableProps {
  title: string;
  variant?: 'solid' | 'outline' | 'ghost';
  textVariant?: 'sm' | 'md' | 'lg';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = ({
  title,
  variant = 'solid',
  textVariant = 'md',
  size = 'md',
  style,
  ...rest
}: ButtonProps) => {
  styles.useVariants({
    variant,
    size,
  });

  return (
    <Pressable {...rest} style={[styles.button, { ...style }]}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create(theme => ({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.md,

    variants: {
      variant: {
        solid: {
          backgroundColor: theme.colors.primary,
        },
        outline: {
          borderWidth: 1,
          borderColor: theme.colors.border,
          backgroundColor: 'transparent',
        },
        ghost: {
          backgroundColor: 'transparent',
        },
      },

      size: {
        sm: {
          paddingVertical: theme.spacing.xs,
          paddingHorizontal: theme.spacing.md,
        },
        md: {
          paddingVertical: theme.spacing.md,
          paddingHorizontal: theme.spacing.lg,
        },
        lg: {
          paddingVertical: theme.spacing.lg,
          paddingHorizontal: theme.spacing.xl,
        },
      },
    },
  },

  text: {
    color: '#000',
    fontWeight: '600',
    variants: {
      variant: {
        solid: {},
        outline: {},
        ghost: {},
      },

      size: {
        sm: { fontSize: 14 },
        md: { fontSize: 16 },
        lg: { fontSize: 18 },
      },
    },
  },
}));

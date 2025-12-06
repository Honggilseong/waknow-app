import { Colors } from './colors';
import { Spacing } from './spacing';
import { Typography } from './typography';

export const DarkTheme = {
  mode: 'dark',

  colors: {
    background: '#112016',
    card: '#1A2C21',
    textPrimary: '#FFFFFF',
    textSecondary: Colors.gray[100],
    primary: Colors.primary.DEFAULT,
    danger: Colors.danger,
    warning: Colors.warning,
    success: Colors.success,
    border: Colors.gray[300],
  },

  spacing: Spacing,
  radius: {
    sm: 4,
    md: 8,
    lg: 12,
  },
  typography: Typography,
};

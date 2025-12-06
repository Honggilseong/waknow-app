import { Colors } from './colors';
import { Spacing } from './spacing';
import { Typography } from './typography';

export const LightTheme = {
  mode: 'light',

  colors: {
    background: '#FFFFFF',
    card: '#F6F8F7',
    textPrimary: Colors.gray[900],
    textSecondary: Colors.gray[300],
    primary: Colors.primary.DEFAULT,
    danger: Colors.danger,
    warning: Colors.warning,
    success: Colors.success,
    border: '#E5E8E6',
  },

  spacing: Spacing,
  radius: {
    sm: 4,
    md: 8,
    lg: 12,
  },
  typography: Typography,
};

import { StyleSheet } from 'react-native-unistyles';

import { LightTheme } from '@/theme/light';
import { DarkTheme } from '@/theme/dark';

export type AppThemes = {
  light: typeof LightTheme;
  dark: typeof DarkTheme;
};
declare module 'react-native-unistyles' {
  export interface UnistylesThemes extends AppThemes {}
}
StyleSheet.configure({
  settings: { initialTheme: 'dark' },

  themes: {
    light: LightTheme,
    dark: DarkTheme,
  },
});

import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';

interface CommonSafeAreaProps {
  children: React.ReactNode;
  shownHeader?: boolean;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
  style?: any;
}

export function CommonSafeArea({
  children,

  edges = ['top', 'bottom'],
  style,
}: CommonSafeAreaProps) {
  return (
    <SafeAreaView edges={edges} style={[styles.base, style]}>
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create(theme => {
  return {
    base: {
      paddingHorizontal: 16,
      flex: 1,
      backgroundColor: theme.colors.background,
    },
  };
});

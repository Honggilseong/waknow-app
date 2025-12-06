import { View, ViewProps } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export const Card = ({ style, children }: ViewProps) => {
  return <View style={[styles.card, style]}>{children}</View>;
};

const styles = StyleSheet.create(theme => ({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    padding: 16,
  },
}));

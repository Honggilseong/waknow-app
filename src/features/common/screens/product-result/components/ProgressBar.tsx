import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export const ProgressBar = ({ value }: { value: number }) => {
  return (
    <View style={styles.track}>
      <View style={[styles.bar, { width: `${value}%` }]} />
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  track: {
    height: 10,
    borderRadius: 10,
    backgroundColor: theme.colors.warning,
    marginTop: 8,
    marginBottom: 12,
  },
  bar: {
    height: 10,
    borderRadius: 10,
    backgroundColor: theme.colors.primary,
  },
}));

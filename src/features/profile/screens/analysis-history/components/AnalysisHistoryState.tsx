import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Text, Button } from '@/components';

type Props = {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
};

export const AnalysisHistoryState = ({
  message,
  actionLabel,
  onAction,
}: Props) => {
  return (
    <View style={styles.container}>
      <Text color="secondary" style={styles.message}>
        {message}
      </Text>
      {actionLabel && onAction && (
        <Button title={actionLabel} size="sm" variant="outline" onPress={onAction} />
      )}
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    padding: theme.spacing.lg,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.card,
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  message: {
    textAlign: 'center',
  },
}));

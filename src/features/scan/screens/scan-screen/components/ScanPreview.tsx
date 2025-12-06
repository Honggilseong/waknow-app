import React from 'react';
import { Image, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Text } from '@/components';

type Props = {
  imageUri: string;
  title: string;
  description: string;
};

export const ScanPreview = ({ imageUri, title, description }: Props) => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: imageUri }} style={styles.preview} />
      <View style={styles.header}>
        <Text size="lg" weight="semibold">
          {title}
        </Text>
        <Text color="secondary" style={styles.subtitle}>
          {description}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  header: {
    alignItems: 'center',
    gap: 4,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  preview: {
    width: 260,
    height: 260,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.card,
    justifyContent: 'center',
  },
}));

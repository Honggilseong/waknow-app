import React, { useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  Easing,
  Modal,
  View,
} from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Text } from '@/components/Text';

type Props = {
  visible: boolean;
  message: string;
};

const PulseDot = ({ delay }: { delay: number }) => {
  const scale = useRef(new Animated.Value(0.7)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1,
          duration: 420,
          delay,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 0.7,
          duration: 420,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );

    loop.start();
    return () => {
      loop.stop();
    };
  }, [delay, scale]);

  return <Animated.View style={[styles.dot, { transform: [{ scale }] }]} />;
};

export const AnalyzeLoadingModal = ({ visible, message }: Props) => {
  const { theme } = useUnistyles();

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <View
        style={[
          styles.backdrop,
          { backgroundColor: 'rgba(0,0,0,0.45)' },
        ]}
      >
        <View style={[styles.card, { backgroundColor: theme.colors.card }]}>
          <ActivityIndicator color={theme.colors.primary} />
          <Text weight="semibold" style={styles.message}>
            {message}
          </Text>
          <View style={styles.dots}>
            {[0, 140, 280].map(delay => (
              <PulseDot key={delay} delay={delay} />
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create(theme => ({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    paddingVertical: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  message: {
    textAlign: 'center',
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.primary,
  },
}));

import React from 'react';
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { NavigationContext } from '@react-navigation/native';
import { ArrowLeftIcon } from 'phosphor-react-native';
import { Text } from './Text';

type HeaderProps = {
  title?: string | React.ReactNode;
  right?: React.ReactNode;
  showBackButton?: boolean;
  onBackPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export const Header = ({
  title,
  right,
  showBackButton = false,
  onBackPress,
  style,
}: HeaderProps) => {
  const navigation = React.useContext(NavigationContext);
  const { theme } = useUnistyles();

  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
      return;
    }

    if (navigation?.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <View style={[styles.base, style]}>
      {showBackButton ? (
        <Pressable
          accessibilityRole="button"
          onPress={handleBack}
          hitSlop={8}
          style={styles.backButton}
        >
          <ArrowLeftIcon size={20} color={theme.colors.textPrimary} />
        </Pressable>
      ) : (
        <View style={styles.backButtonPlaceholder} />
      )}

      <View style={styles.titleWrapper}>
        {typeof title === 'string' ? (
          <Text size="2xl" style={styles.text}>
            {title}
          </Text>
        ) : (
          title
        )}
      </View>

      <View style={styles.rightSlot}>{right}</View>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  base: {
    paddingVertical: 16,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.background,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  backButton: {
    padding: theme.spacing.xs,
  },
  backButtonPlaceholder: {
    width: 36,
  },
  titleWrapper: {
    flex: 1,
    alignItems: 'center',
  },
  text: {
    fontWeight: '700',
  },
  rightSlot: {
    minWidth: 36,
    alignItems: 'flex-end',
  },
}));

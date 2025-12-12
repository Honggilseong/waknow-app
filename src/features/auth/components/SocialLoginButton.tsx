import React, { useCallback, useMemo } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { AppleLogo } from 'phosphor-react-native';
import Svg, { Path } from 'react-native-svg';

import { Text } from '@/components';
import { Colors } from '@/theme/colors';

type Provider = 'google' | 'apple';

type SocialLoginButtonProps = {
  provider: Provider;
  title: string;
  onPress: () => void;
  isLoading?: boolean;
  disabled?: boolean;
  testID?: string;
};

type Palette = {
  background: string;
  text: string;
  border?: string;
  pressed?: string;
};

const GOOGLE_ICON_SIZE = 18;
const APPLE_ICON_SIZE = 20;

const GoogleGlyph = ({ size = GOOGLE_ICON_SIZE }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path
      fill="#4285F4"
      d="M23.52 12.27c0-.85-.08-1.66-.22-2.45H12v4.63h6.48c-.28 1.5-1.13 2.77-2.4 3.62v3h3.87c2.26-2.08 3.57-5.15 3.57-8.8Z"
    />
    <Path
      fill="#34A853"
      d="M12 24c3.24 0 5.96-1.07 7.95-2.93l-3.87-3c-1.07.72-2.45 1.15-4.08 1.15-3.14 0-5.8-2.12-6.76-4.97H1.26v3.12C3.23 21.31 7.27 24 12 24Z"
    />
    <Path
      fill="#FBBC05"
      d="M5.24 14.25c-.24-.73-.38-1.51-.38-2.25s.14-1.52.38-2.25V6.63H1.26A11.96 11.96 0 0 0 0 12c0 1.94.46 3.78 1.26 5.37z"
    />
    <Path
      fill="#EA4335"
      d="M12 4.78c1.76 0 3.33.6 4.57 1.77l3.42-3.42C17.96 1.08 15.24 0 12 0 7.27 0 3.23 2.69 1.26 6.63l3.98 3.12C6.2 6.9 8.86 4.78 12 4.78Z"
    />
  </Svg>
);

export const SocialLoginButton = ({
  provider,
  title,
  onPress,
  isLoading = false,
  disabled = false,
  testID,
}: SocialLoginButtonProps) => {
  const { theme } = useUnistyles();
  const isDark = theme.mode === 'dark';

  const palette = useMemo<Palette>(() => {
    if (provider === 'google') {
      return {
        background: Colors.white,
        text: '#3C4043',
        border: theme.colors.border,
        pressed: '#F6F8F7',
      };
    }

    return {
      background: isDark ? Colors.white : Colors.black,
      text: isDark ? Colors.black : Colors.white,
      border: isDark ? theme.colors.border : undefined,
      pressed: isDark ? '#F1F1F1' : '#0A0A0A',
    };
  }, [isDark, provider, theme.colors.border]);

  const handlePress = useCallback(() => {
    if (disabled || isLoading) {
      return;
    }

    onPress();
  }, [disabled, isLoading, onPress]);

  const buttonStyle = useCallback(
    ({ pressed }: { pressed: boolean }) => [
      styles.button,
      {
        backgroundColor: pressed && palette.pressed ? palette.pressed : palette.background,
        borderColor: palette.border ?? 'transparent',
        borderWidth: palette.border ? 1 : 0,
        opacity: disabled || isLoading ? 0.8 : 1,
      },
    ],
    [disabled, isLoading, palette.background, palette.border, palette.pressed],
  );

  const icon = useMemo(() => {
    if (provider === 'google') {
      return <GoogleGlyph />;
    }

    return (
      <AppleLogo
        size={APPLE_ICON_SIZE}
        color={palette.text}
        weight="fill"
      />
    );
  }, [palette.text, provider]);

  return (
    <Pressable
      accessibilityRole="button"
      onPress={handlePress}
      style={buttonStyle}
      disabled={disabled || isLoading}
      testID={testID}
    >
      <View style={styles.iconSlot}>{icon}</View>
      <Text weight="semibold" style={[styles.label, { color: palette.text }]}>
        {title}
      </Text>
      <View style={styles.iconSlot}>
        {isLoading ? (
          <ActivityIndicator size="small" color={palette.text} />
        ) : null}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create(theme => ({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.radius.md,
  },
  iconSlot: {
    width: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    flex: 1,
    textAlign: 'center',
  },
}));

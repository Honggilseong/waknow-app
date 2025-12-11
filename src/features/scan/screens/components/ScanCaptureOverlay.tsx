import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  View,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { XIcon, ImageSquareIcon } from 'phosphor-react-native';

import { Text } from '@/components/Text';

type Props = {
  title: string;
  guidance: string;
  tip: string;
  isCapturing: boolean;
  errorMessage: string | null;
  onClose: () => void;
  onShutterPress: () => void;
  onPickFromLibrary?: () => void;
};

const FRAME_BORDER_WIDTH = 2;
const CORNER_THICKNESS = 4;
const CORNER_SIZE = 28;
const SHUTTER_SIZE = 84;
const GALLERY_BUTTON_SIZE = 64;

export const ScanCaptureOverlay = ({
  title,
  guidance,
  tip,
  isCapturing,
  errorMessage,
  onClose,
  onShutterPress,
  onPickFromLibrary,
}: Props) => {
  const { theme } = useUnistyles();
  const disableActions = isCapturing;

  const renderCorner = (positionStyle: StyleProp<ViewStyle>) => (
    <View
      style={[
        styles.corner,
        {
          borderColor: theme.colors.primary,
        },
        positionStyle,
      ]}
    />
  );

  return (
    <View style={styles.overlayContainer} pointerEvents="box-none">
      <View style={styles.dimming} />

      <SafeAreaView style={styles.topArea} edges={['top', 'left', 'right']}>
        <View style={styles.topBar}>
          <Pressable
            onPress={onClose}
            hitSlop={12}
            style={({ pressed }) => [
              styles.iconButton,
              {
                backgroundColor: '#00000080',
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <XIcon size={20} color={theme.colors.textPrimary} weight="bold" />
          </Pressable>

          <Text weight="semibold" style={styles.title}>
            {title}
          </Text>

          <View style={styles.iconPlaceholder} />
        </View>
      </SafeAreaView>

      <View style={styles.guidanceContainer} pointerEvents="none">
        <Text weight="bold" size="xl" style={styles.guidance}>
          {guidance}
        </Text>
      </View>

      <View style={styles.frameWrapper} pointerEvents="none">
        <View
          style={[
            styles.frame,
            {
              borderColor: '#FFFFFFB3',
              borderWidth: FRAME_BORDER_WIDTH,
            },
          ]}
        >
          {renderCorner(styles.topLeft)}
          {renderCorner(styles.topRight)}
          {renderCorner(styles.bottomLeft)}
          {renderCorner(styles.bottomRight)}
        </View>
      </View>

      <SafeAreaView style={styles.bottomArea} edges={['bottom', 'left', 'right']}>
        <View style={styles.tipGroup}>
          <Text color="secondary" style={styles.tip}>
            {tip}
          </Text>
          {errorMessage ? (
            <Text color="danger" weight="semibold" style={styles.errorText}>
              {errorMessage}
            </Text>
          ) : null}
        </View>

        <View style={styles.controls}>
          <View style={styles.sideButtonSlot}>
            <Pressable
              disabled={!onPickFromLibrary || disableActions}
              onPress={onPickFromLibrary}
              hitSlop={8}
              style={({ pressed }) => [
                styles.galleryButton,
                {
                  backgroundColor: '#1F1F1FB3',
                  opacity:
                    disableActions || !onPickFromLibrary
                      ? 0.45
                      : pressed
                      ? 0.85
                      : 1,
                },
              ]}
            >
              <ImageSquareIcon
                size={28}
                color={theme.colors.textPrimary}
                weight="fill"
              />
            </Pressable>
          </View>

          <Pressable
            onPress={onShutterPress}
            disabled={disableActions}
            hitSlop={10}
            style={({ pressed }) => [
              styles.shutter,
              {
                opacity: disableActions ? 0.7 : 1,
                transform: [{ scale: pressed && !disableActions ? 0.96 : 1 }],
                shadowColor: theme.colors.primary,
              },
            ]}
          >
            {isCapturing ? (
              <ActivityIndicator color="#0F0F0F" />
            ) : (
              <View
                style={[
                  styles.shutterInner,
                  { backgroundColor: theme.colors.primary },
                ]}
              />
            )}
          </Pressable>

          <View style={styles.sideButtonSlot} />
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  overlayContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  dimming: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#00000066',
  },
  topArea: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPlaceholder: {
    width: 40,
    height: 40,
  },
  title: {
    color: theme.colors.textPrimary,
  },
  guidanceContainer: {
    alignItems: 'center',
    marginTop: theme.spacing.lg,
    paddingHorizontal: theme.spacing.lg,
  },
  guidance: {
    color: '#FFFFFF',
    textAlign: 'center',
  },
  frameWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  frame: {
    width: '86%',
    aspectRatio: 0.7,
    borderStyle: 'dashed',
    borderRadius: theme.radius.xl,
  },
  corner: {
    position: 'absolute',
    width: CORNER_SIZE,
    height: CORNER_SIZE,
    borderRadius: theme.radius.md,
  },
  topLeft: {
    top: -FRAME_BORDER_WIDTH,
    left: -FRAME_BORDER_WIDTH,
    borderTopWidth: CORNER_THICKNESS,
    borderLeftWidth: CORNER_THICKNESS,
  },
  topRight: {
    top: -FRAME_BORDER_WIDTH,
    right: -FRAME_BORDER_WIDTH,
    borderTopWidth: CORNER_THICKNESS,
    borderRightWidth: CORNER_THICKNESS,
  },
  bottomLeft: {
    bottom: -FRAME_BORDER_WIDTH,
    left: -FRAME_BORDER_WIDTH,
    borderBottomWidth: CORNER_THICKNESS,
    borderLeftWidth: CORNER_THICKNESS,
  },
  bottomRight: {
    bottom: -FRAME_BORDER_WIDTH,
    right: -FRAME_BORDER_WIDTH,
    borderBottomWidth: CORNER_THICKNESS,
    borderRightWidth: CORNER_THICKNESS,
  },
  bottomArea: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  tipGroup: {
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  tip: {
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 20,
  },
  errorText: {
    textAlign: 'center',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
  },
  sideButtonSlot: {
    width: GALLERY_BUTTON_SIZE,
    height: GALLERY_BUTTON_SIZE,
    marginHorizontal: theme.spacing.xl / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  galleryButton: {
    width: GALLERY_BUTTON_SIZE,
    height: GALLERY_BUTTON_SIZE,
    borderRadius: GALLERY_BUTTON_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutter: {
    width: SHUTTER_SIZE,
    height: SHUTTER_SIZE,
    borderRadius: SHUTTER_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0F0F0F',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.45,
    shadowRadius: 18,
    elevation: 12,
  },
  shutterInner: {
    width: SHUTTER_SIZE - 20,
    height: SHUTTER_SIZE - 20,
    borderRadius: (SHUTTER_SIZE - 20) / 2,
  },
}));

// src/navigation/components/BottomTabBar.tsx
import React, { useMemo, useRef } from 'react';
import {
  Alert,
  PermissionsAndroid,
  Platform,
  Pressable,
  View,
} from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { HouseIcon, QrCodeIcon, UserIcon } from 'phosphor-react-native';
import { useTranslation } from 'react-i18next';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import ImageCropPicker, { ImageOrVideo } from 'react-native-image-crop-picker';

import { Text } from '@/components/Text';
import { RootTabParamList } from '../types';

const tabIcons = {
  HomeStack: HouseIcon,
  ScanStack: QrCodeIcon,
  ProfileStack: UserIcon,
} as const;

export const BottomTabBar = ({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) => {
  const { theme } = useUnistyles();
  const { t } = useTranslation();
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => ['32%'], []);
  const labelKeys: Record<keyof typeof tabIcons, string> = {
    HomeStack: 'navigation.home',
    ScanStack: 'navigation.scan',
    ProfileStack: 'navigation.profile',
  };

  const isCameraCaptureScreen = useMemo(() => {
    const focusedTab = state.routes[state.index];
    if (focusedTab?.name !== 'ScanStack') {
      return false;
    }

    const nestedRouteName =
      getFocusedRouteNameFromRoute(focusedTab) ?? 'ScanScreen';

    return nestedRouteName === 'CameraCapture';
  }, [state]);

  const openSheet = () => {
    bottomSheetRef.current?.present();
  };

  const requestGalleryPermission = async () => {
    if (Platform.OS !== 'android') {
      return true;
    }

    const permission =
      Platform.Version >= 33
        ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
        : PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE;
    const status = await PermissionsAndroid.request(permission);

    if (status === PermissionsAndroid.RESULTS.GRANTED) {
      return true;
    }

    Alert.alert(
      t('scan.library.permissionTitle'),
      t('scan.library.permissionDescription'),
    );
    return false;
  };

  const handleUploadPress = async () => {
    bottomSheetRef.current?.dismiss();
    const hasPermission = await requestGalleryPermission();
    if (!hasPermission) {
      return;
    }

    try {
      const picked = await ImageCropPicker.openPicker({
        mediaType: 'photo',
        cropping: false,
      });
      const image: ImageOrVideo | undefined = Array.isArray(picked)
        ? picked[0]
        : picked;

      const imageUri = image?.path ?? image?.sourceURL;
      if (imageUri) {
        navigation.navigate(
          'ScanStack' as keyof RootTabParamList,
          {
            screen: 'ScanScreen',
            params: { imageUri },
          } as never,
        );
      }
    } catch (error) {
      const pickerError = error as { code?: string };
      if (pickerError.code === 'E_PICKER_CANCELLED') {
        return;
      }
      console.warn('Image picker error', error);
    }
  };

  const handleCapturePress = () => {
    bottomSheetRef.current?.dismiss();
    navigation.navigate(
      'ScanStack' as keyof RootTabParamList,
      {
        screen: 'CameraCapture',
      } as never,
    );
  };

  if (isCameraCaptureScreen) {
    return null;
  }

  return (
    <>
      <View style={styles.wrapper}>
        <View
          style={[
            styles.container,
            styles.elevated,
            { paddingBottom: theme.spacing.md },
          ]}
        >
          {state.routes.map((route, index) => {
            const isFocused = state.index === index;
            const Icon = tabIcons[route.name as keyof typeof tabIcons];
            const labelKey = labelKeys[route.name as keyof typeof labelKeys];
            const label =
              descriptors[route.key].options.title ??
              (labelKey ? t(labelKey) : route.name);

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name as never);
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            const isCenter = route.name === 'ScanStack';

            if (isCenter) {
              return (
                <Pressable
                  key={route.key}
                  accessibilityRole="button"
                  accessibilityState={isFocused ? { selected: true } : {}}
                  accessibilityLabel={label}
                  onPress={() => {
                    const event = navigation.emit({
                      type: 'tabPress',
                      target: route.key,
                      canPreventDefault: true,
                    });

                    if (!event.defaultPrevented) {
                      openSheet();
                    }
                  }}
                  onLongPress={onLongPress}
                  style={({ pressed }) => [
                    styles.centerWrapper,
                    pressed && styles.pressed,
                  ]}
                >
                  <View style={styles.centerButton}>
                    {Icon ? (
                      <Icon
                        size={28}
                        color={theme.colors.textPrimary}
                        weight="fill"
                      />
                    ) : null}
                  </View>
                  <Text size="sm" weight="semibold" style={styles.centerLabel}>
                    {label}
                  </Text>
                </Pressable>
              );
            }

            return (
              <Pressable
                key={route.key}
                accessibilityRole="button"
                accessibilityState={isFocused ? { selected: true } : {}}
                accessibilityLabel={label}
                onPress={onPress}
                onLongPress={onLongPress}
                style={({ pressed }) => [
                  styles.tabItem,
                  pressed && styles.pressed,
                ]}
              >
                {Icon ? (
                  <Icon
                    size={24}
                    color={
                      isFocused
                        ? theme.colors.primary
                        : theme.colors.textSecondary
                    }
                    weight={isFocused ? 'fill' : 'regular'}
                  />
                ) : null}
                <Text
                  size="sm"
                  weight="semibold"
                  style={[
                    styles.label,
                    {
                      color: isFocused
                        ? theme.colors.primary
                        : theme.colors.textSecondary,
                    },
                  ]}
                >
                  {label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
      <BottomSheetModal
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        enablePanDownToClose
        backgroundStyle={{ backgroundColor: theme.colors.background }}
        handleIndicatorStyle={{ backgroundColor: theme.colors.border }}
        backdropComponent={props => (
          <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            opacity={0.25}
          />
        )}
      >
        <BottomSheetView style={styles.sheetContent}>
          <Text size="lg" weight="bold">
            {t('scan.actionSheet.title')}
          </Text>
          <Text size="sm" color="secondary" style={styles.sheetSubtitle}>
            {t('scan.actionSheet.description')}
          </Text>

          <View style={styles.sheetActions}>
            <Pressable
              onPress={handleUploadPress}
              style={({ pressed }) => [
                styles.sheetButton,
                { backgroundColor: theme.colors.card },
                pressed && styles.pressed,
              ]}
            >
              <Text weight="semibold">{t('scan.actionSheet.uploadTitle')}</Text>
              <Text size="sm" color="secondary">
                {t('scan.actionSheet.uploadDescription')}
              </Text>
            </Pressable>
            <Pressable
              onPress={handleCapturePress}
              style={({ pressed }) => [
                styles.sheetButton,
                { backgroundColor: theme.colors.card },
                pressed && styles.pressed,
              ]}
            >
              <Text weight="semibold">
                {t('scan.actionSheet.captureTitle')}
              </Text>
              <Text size="sm" color="secondary">
                {t('scan.actionSheet.captureDescription')}
              </Text>
            </Pressable>
          </View>
        </BottomSheetView>
      </BottomSheetModal>
    </>
  );
};

const styles = StyleSheet.create(theme => ({
  wrapper: {
    paddingHorizontal: theme.spacing.lg,
    backgroundColor: theme.colors.background,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.card,
    borderTopLeftRadius: theme.radius.lg,
    borderTopRightRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.md,
  },
  elevated: {
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: -2 },
    shadowRadius: 8,
    elevation: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
    paddingVertical: theme.spacing.sm,
  },
  label: {
    fontWeight: '600',
  },
  centerWrapper: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.xs,
    marginTop: -(theme.spacing['2xl'] + theme.spacing.sm),
  },
  centerButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.colors.primary,
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 12,
  },
  centerLabel: {
    color: theme.colors.textPrimary,
  },
  pressed: {
    opacity: 0.85,
  },
  sheetContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  sheetSubtitle: {
    color: theme.colors.textSecondary,
  },
  sheetActions: {
    gap: theme.spacing.sm,
  },
  sheetButton: {
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.md,
    gap: 4,
  },
}));

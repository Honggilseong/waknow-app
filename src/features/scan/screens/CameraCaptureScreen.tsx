import React, { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Platform,
  Pressable,
  View,
} from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import {
  Camera,
  CameraPermissionStatus,
  useCameraDevice,
} from 'react-native-vision-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import ImageCropPicker, { ImageOrVideo } from 'react-native-image-crop-picker';

import { Text } from '@/components/Text';
import { ScanStackParamList } from '@/navigation/types';
import { ScanCaptureOverlay } from './components/ScanCaptureOverlay';

type Props = NativeStackScreenProps<ScanStackParamList, 'CameraCapture'>;

const CameraCaptureScreen = ({ navigation }: Props) => {
  const { theme } = useUnistyles();
  const device = useCameraDevice('back');
  const cameraRef = useRef<Camera>(null);
  const isFocused = useIsFocused();
  const [permission, setPermission] = useState<CameraPermissionStatus>();
  const [isCapturing, setIsCapturing] = useState(false);
  const [captureError, setCaptureError] = useState<string | null>(null);
  const { t } = useTranslation();

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const ensurePermission = async () => {
        const status = Camera.getCameraPermissionStatus();

        if (!isActive) {
          return;
        }

        if (status === 'granted') {
          setPermission(status);
          return;
        }

        if (status === 'not-determined') {
          const requested = await Camera.requestCameraPermission();
          if (isActive) {
            setPermission(requested);
          }
          return;
        }

        setPermission(status);
      };

      ensurePermission();

      return () => {
        isActive = false;
      };
    }, []),
  );

  const formatImageUri = useCallback((path: string) => {
    if (Platform.OS === 'android') {
      if (path.startsWith('content://')) {
        return path;
      }
      return path.startsWith('file://') ? path : `file://${path}`;
    }

    if (Platform.OS === 'ios') {
      return path.startsWith('file://') ? path : `file://${path}`;
    }

    return path;
  }, []);

  const navigateToScanScreen = useCallback(
    (uri: string) => {
      navigation.reset({
        index: 0,
        routes: [
          {
            name: 'ScanScreen',
            params: { imageUri: uri },
          },
        ],
      });
    },
    [navigation],
  );

  const handleTakePhoto = useCallback(async () => {
    if (!cameraRef.current || !device || permission !== 'granted') {
      setCaptureError(t('scan.camera.captureError'));
      return;
    }

    setIsCapturing(true);
    setCaptureError(null);
    try {
      const photo = await cameraRef.current.takePhoto({
        enableShutterSound: true,
      });
      const uri = formatImageUri(photo.path);

      navigateToScanScreen(uri);
    } catch {
      setCaptureError(t('scan.camera.captureError'));
    } finally {
      setIsCapturing(false);
    }
  }, [device, formatImageUri, navigateToScanScreen, permission, t]);

  const handlePickFromLibrary = useCallback(async () => {
    setCaptureError(null);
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
        navigateToScanScreen(formatImageUri(imageUri));
      }
    } catch (error) {
      const pickerError = error as { code?: string };
      if (pickerError.code === 'E_PICKER_CANCELLED') {
        return;
      }
      setCaptureError(t('scan.camera.captureError'));
    }
  }, [formatImageUri, navigateToScanScreen, t]);

  const handleRequestPermission = useCallback(() => {
    Linking.openSettings();
  }, []);

  const handleClose = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.reset({
      index: 0,
      routes: [{ name: 'ScanScreen' }],
    });
  }, [navigation]);

  if (!device) {
    return (
      <SafeAreaView
        style={[styles.fallback, { backgroundColor: theme.colors.background }]}
      >
        <Text weight="bold" size="lg">
          {t('scan.camera.noDevice')}
        </Text>
        <Text color="secondary">{t('scan.camera.noDeviceDescription')}</Text>
      </SafeAreaView>
    );
  }

  if (permission && permission !== 'granted') {
    return (
      <SafeAreaView
        style={[styles.fallback, { backgroundColor: theme.colors.background }]}
      >
        <Text weight="bold" size="lg">
          {t('scan.camera.permissionTitle')}
        </Text>
        <Text color="secondary" style={styles.permissionDescription}>
          {t('scan.camera.permissionDescription')}
        </Text>
        <Pressable
          onPress={handleRequestPermission}
          style={({ pressed }) => [
            styles.permissionButton,
            {
              opacity: pressed ? 0.85 : 1,
              backgroundColor: theme.colors.primary,
            },
          ]}
        >
          <Text weight="semibold" style={styles.permissionButtonText}>
            {t('scan.camera.openSettings')}
          </Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  if (!permission) {
    return (
      <SafeAreaView
        style={[styles.fallback, { backgroundColor: theme.colors.background }]}
      >
        <ActivityIndicator color={theme.colors.primary} />
        <Text color="secondary">{t('scan.camera.preparing')}</Text>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <Camera
        ref={cameraRef}
        style={styles.camera}
        device={device}
        isActive={isFocused && permission === 'granted'}
        photo
      />

      <ScanCaptureOverlay
        title={t('scan.camera.overlayTitle')}
        guidance={t('scan.camera.alignLabel')}
        tip={t('scan.camera.captureTip')}
        errorMessage={captureError}
        isCapturing={isCapturing}
        onClose={handleClose}
        onShutterPress={handleTakePhoto}
        onPickFromLibrary={handlePickFromLibrary}
      />
    </View>
  );
};

export default CameraCaptureScreen;

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  fallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
  },
  permissionButton: {
    marginTop: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.md,
  },
  permissionButtonText: {
    color: '#fff',
  },
  permissionDescription: {
    textAlign: 'center',
  },
}));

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
import { useFocusEffect } from '@react-navigation/native';
import { CaretLeftIcon } from 'phosphor-react-native';
import { useTranslation } from 'react-i18next';

import { Text } from '@/components/Text';
import { ScanStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<ScanStackParamList, 'CameraCapture'>;

const CameraCaptureScreen = ({ navigation }: Props) => {
  const { theme } = useUnistyles();
  const device = useCameraDevice('back');
  const cameraRef = useRef<Camera>(null);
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

      navigation.reset({
        index: 0,
        routes: [
          {
            name: 'ScanScreen',
            params: { imageUri: uri },
          },
        ],
      });
    } catch {
      setCaptureError(t('scan.camera.captureError'));
    } finally {
      setIsCapturing(false);
    }
  }, [device, formatImageUri, navigation, permission, t]);

  const handleRequestPermission = useCallback(() => {
    Linking.openSettings();
  }, []);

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
        isActive
        photo
      />

      <SafeAreaView style={styles.overlay} edges={['top']}>
        <View style={styles.topBar}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={({ pressed }) => [
              styles.backButton,
              {
                opacity: pressed ? 0.8 : 1,
                backgroundColor: theme.colors.background + '80',
              },
            ]}
          >
            <CaretLeftIcon
              size={20}
              color={theme.colors.textPrimary}
              weight="bold"
            />
          </Pressable>
          <Text weight="semibold" style={styles.title}>
            {t('scan.camera.title')}
          </Text>
          <View style={styles.iconButton} />
        </View>
      </SafeAreaView>

      {captureError ? (
        <SafeAreaView edges={['bottom']} style={styles.errorContainer}>
          <Text color="danger" weight="semibold" style={styles.errorText}>
            {captureError}
          </Text>
        </SafeAreaView>
      ) : null}

      <View style={styles.bottomBar}>
        <Pressable
          onPress={handleTakePhoto}
          disabled={isCapturing}
          style={({ pressed }) => [
            styles.shutterOuter,
            {
              borderColor: theme.colors.card,
              transform: [{ scale: pressed && !isCapturing ? 0.96 : 1 }],
            },
          ]}
        >
          {isCapturing ? (
            <ActivityIndicator color={theme.colors.textPrimary} />
          ) : (
            <View
              style={[
                styles.shutterInner,
                { backgroundColor: theme.colors.primary },
              ]}
            />
          )}
        </Pressable>
      </View>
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
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingBottom: theme.spacing.lg,
    alignItems: 'center',
  },
  shutterOuter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00000080',
  },
  shutterInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 36,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: 18,
  },
  title: {
    color: theme.colors.textPrimary,
  },
  backLabel: {
    color: theme.colors.textPrimary,
    marginLeft: 6,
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
  errorContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: theme.spacing.md,
  },
  errorText: {
    textAlign: 'center',
  },
}));

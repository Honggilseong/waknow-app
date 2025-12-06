import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, View, Linking } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import {
  Camera,
  CameraPermissionStatus,
  useCameraDevice,
} from 'react-native-vision-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { X } from 'phosphor-react-native';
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
  const { t } = useTranslation();

  useEffect(() => {
    Camera.requestCameraPermission().then(setPermission);
  }, []);

  const handleTakePhoto = useCallback(async () => {
    if (!cameraRef.current || !device || permission !== 'authorized') {
      return;
    }

    setIsCapturing(true);
    try {
      const photo = await cameraRef.current.takePhoto({
        enableShutterSound: true,
      });
      const uri = photo.path.startsWith('file://')
        ? photo.path
        : `file://${photo.path}`;

      navigation.replace('ScanScreen', {
        imageUri: uri,
      });
    } finally {
      setIsCapturing(false);
    }
  }, [device, navigation, permission]);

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

  if (permission && permission !== 'authorized') {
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
              styles.iconButton,
              {
                opacity: pressed ? 0.8 : 1,
                backgroundColor: theme.colors.background + '80',
              },
            ]}
          >
            <X size={18} color={theme.colors.textPrimary} weight="bold" />
          </Pressable>
          <Text weight="semibold" style={styles.title}>
            {t('scan.camera.title')}
          </Text>
          <View style={styles.iconButton} />
        </View>
      </SafeAreaView>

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
  title: {
    color: theme.colors.textPrimary,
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

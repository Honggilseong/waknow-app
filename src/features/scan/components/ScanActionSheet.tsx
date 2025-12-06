import React, { forwardRef, useCallback, useMemo } from 'react';
import {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetModalProps,
} from '@gorhom/bottom-sheet';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { CameraIcon, ImageSquareIcon } from 'phosphor-react-native';
import { useTranslation } from 'react-i18next';

import { Text } from '@/components/Text';

import { ScanActionSheetOption } from './ScanActionSheetOption';

interface Props extends Omit<BottomSheetModalProps, 'snapPoints'> {
  onUploadPress: () => void;
  onCapturePress: () => void;
}

export const ScanActionSheet = forwardRef<BottomSheetModal, Props>(
  ({ onUploadPress, onCapturePress, ...rest }, ref) => {
    const snapPoints = useMemo(() => ['32%'], []);
    const { theme } = useUnistyles();
    const { t } = useTranslation();

    const BottomSheetBackDrop = useCallback(
      (props: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop
          {...props}
          appearsOnIndex={0}
          disappearsOnIndex={-1}
          opacity={0.25}
        />
      ),
      [],
    );
    return (
      <BottomSheetModal
        ref={ref}
        snapPoints={snapPoints}
        enablePanDownToClose
        backgroundStyle={{ backgroundColor: theme.colors.background }}
        handleIndicatorStyle={{ backgroundColor: theme.colors.border }}
        backdropComponent={BottomSheetBackDrop}
        {...rest}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Text size="lg" weight="bold">
              {t('scan.actionSheet.title')}
            </Text>
            <Text size="sm" color="secondary">
              {t('scan.actionSheet.description')}
            </Text>
          </View>

          <View style={styles.options}>
            <ScanActionSheetOption
              title={t('scan.actionSheet.uploadTitle')}
              description={t('scan.actionSheet.uploadDescription')}
              icon={ImageSquareIcon}
              onPress={onUploadPress}
            />
            <ScanActionSheetOption
              title={t('scan.actionSheet.captureTitle')}
              description={t('scan.actionSheet.captureDescription')}
              icon={CameraIcon}
              onPress={onCapturePress}
            />
          </View>
        </View>
      </BottomSheetModal>
    );
  },
);

ScanActionSheet.displayName = 'ScanActionSheet';

const styles = StyleSheet.create(theme => ({
  content: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  header: {
    gap: 6,
  },
  options: {
    gap: theme.spacing.sm,
  },
}));

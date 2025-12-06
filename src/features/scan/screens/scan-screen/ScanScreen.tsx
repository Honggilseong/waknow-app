import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert, Platform, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import TextRecognition from '@react-native-ml-kit/text-recognition';
import { useTranslation } from 'react-i18next';

import { Header, ScrollView } from '@/components';
import { useAppNavigation, useAppRoute } from '@/navigation/hooks';
import { useAnalyzeMutation } from '../../hooks/useAnalyzeMutation';
import { ScanPreview } from './components/ScanPreview';
import { ScanResultCard } from './components/ScanResultCard';
import { ScanEmptyState } from './components/ScanEmptyState';
import {
  Ingredient,
  IngredientType,
} from '@/features/common/screens/product-result/components/ingredients/mockData';
import { AnalyzeIngredient } from '../../api/analyzeApi';
import { AnalyzeLoadingModal } from './components/AnalyzeLoadingModal';

const ScanScreen = () => {
  const route = useAppRoute<'ScanScreen'>();
  const imageUri = route.params?.imageUri;
  const [recognizedText, setRecognizedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { t } = useTranslation();
  const navigation = useAppNavigation();
  const { mutate: analyze, isPending: isSubmitting } = useAnalyzeMutation();

  const normalizedPath = useMemo(() => {
    if (!imageUri) return null;

    if (Platform.OS === 'ios') {
      return imageUri.startsWith('file://') ? imageUri : `file://${imageUri}`;
    }

    if (Platform.OS === 'android') {
      if (imageUri.startsWith('content://')) return imageUri;
      return imageUri.replace('file://', '');
    }

    return imageUri;
  }, [imageUri]);

  const normalizeIngredientType = (type?: string): IngredientType => {
    if (type === 'danger' || type === 'warning' || type === 'safe') {
      return type;
    }

    if (type === 'allergy') {
      return 'danger';
    }

    if (type === 'caution') {
      return 'warning';
    }

    return 'safe';
  };

  const mapIngredients = useCallback(
    (items: AnalyzeIngredient[] = []): Ingredient[] =>
      items.map((item, index) => ({
        id: `${item.session_id ?? 'ingredient'}-${index}`,
        name: item.name,
        type: normalizeIngredientType(item.type),
        reason: item.reason ?? null,
      })),
    [],
  );

  const getProductName = useCallback(() => {
    const text = recognizedText.trim();
    if (!text) {
      return '';
    }

    const firstLine = text
      .split('\n')
      .map(line => line.trim())
      .find(Boolean);

    return firstLine || text;
  }, [recognizedText]);

  const handleSubmit = useCallback(() => {
    const text = recognizedText.trim();

    if (!text || !imageUri) {
      return;
    }

    analyze(
      {
        rawText: text,
        imageUri,
      },
      {
        onSuccess: data => {
          const ingredients = mapIngredients(data.ingredients ?? []);
          navigation.navigate('HomeStack', {
            screen: 'ProductResultScreen',
            params: {
              ingredients,
              productName: getProductName(),
            },
          });
        },
        onError: () => {
          Alert.alert(t('scan.submitErrorTitle'), t('scan.submitErrorMessage'));
        },
      },
    );
  }, [
    analyze,
    getProductName,
    imageUri,
    mapIngredients,
    navigation,
    recognizedText,
    t,
  ]);

  useEffect(() => {
    if (!normalizedPath) {
      setRecognizedText('');
      setError(null);
      return;
    }

    let isCancelled = false;
    setIsProcessing(true);
    setError(null);
    TextRecognition.recognize(normalizedPath)
      .then(result => {
        if (isCancelled) {
          return;
        }
        console.log(result.blocks);
        setRecognizedText(result.text.trim());
      })
      .catch(() => {
        if (isCancelled) {
          return;
        }
        setError(t('scan.result.error'));
        setRecognizedText('');
      })
      .finally(() => {
        if (isCancelled) {
          return;
        }
        setIsProcessing(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [normalizedPath, t]);

  return (
    <>
      <ScrollView contentContainerStyle={styles.content}>
        <Header title="Scan" />
        {imageUri ? (
          <View style={styles.loadedContainer}>
            <ScanPreview
              imageUri={imageUri}
              title={t('scan.preview.title')}
              description={t('scan.preview.description')}
            />

            <ScanResultCard
              recognizedText={recognizedText}
              isProcessing={isProcessing}
              error={error}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
            />
          </View>
        ) : (
          <ScanEmptyState />
        )}
      </ScrollView>

      <AnalyzeLoadingModal
        visible={isSubmitting}
        message={t('scan.submitting')}
      />
    </>
  );
};

export default ScanScreen;

const styles = StyleSheet.create(theme => ({
  content: {
    flexGrow: 1,
    paddingBottom: theme.spacing.lg,
  },
  loadedContainer: {
    flex: 1,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    gap: theme.spacing.md,
  },
}));

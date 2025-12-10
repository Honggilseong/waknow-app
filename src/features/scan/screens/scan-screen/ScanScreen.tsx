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
import { ScanLanguageSelector } from './components/ScanLanguageSelector';
import { ScanLanguageModal } from './components/ScanLanguageModal';
import {
  SCAN_LANGUAGE_OPTIONS,
  ScanLanguageOption,
  getLanguageById,
} from './constants/scanLanguages';
import {
  getStoredScanLanguage,
  storeScanLanguage,
} from './storage/scanLanguageStorage';

const ScanScreen = () => {
  const route = useAppRoute<'ScanScreen'>();
  const imageUri = route.params?.imageUri;
  const [recognizedText, setRecognizedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isEditingText, setIsEditingText] = useState(false);
  const [selectedLanguage, setSelectedLanguage] =
    useState<ScanLanguageOption | null>(null);
  const [isLanguageModalVisible, setIsLanguageModalVisible] = useState(false);
  const [isLoadingLanguage, setIsLoadingLanguage] = useState(true);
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

  useEffect(() => {
    let isActive = true;

    const loadStoredLanguage = async () => {
      try {
        const stored = await getStoredScanLanguage();
        if (!isActive) {
          return;
        }

        const option = getLanguageById(stored);
        if (option) {
          setSelectedLanguage(option);
        }
      } finally {
        if (isActive) {
          setIsLoadingLanguage(false);
        }
      }
    };

    loadStoredLanguage();

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    if (!normalizedPath || isLoadingLanguage) {
      return;
    }

    if (!selectedLanguage) {
      setIsEditingText(false);
      setIsLanguageModalVisible(true);
    }
  }, [isLoadingLanguage, normalizedPath, selectedLanguage]);

  useEffect(() => {
    if (!normalizedPath) {
      setIsLanguageModalVisible(false);
      setIsEditingText(false);
    }
  }, [normalizedPath]);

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

    setIsEditingText(false);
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
    if (!normalizedPath || !selectedLanguage) {
      setRecognizedText('');
      setError(null);
      setIsProcessing(false);
      setIsEditingText(false);
      return;
    }

    let isCancelled = false;
    setIsEditingText(false);
    setIsProcessing(true);
    setError(null);
    setRecognizedText('');
    TextRecognition.recognize(normalizedPath, selectedLanguage.script)
      .then(result => {
        if (isCancelled) {
          return;
        }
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
  }, [normalizedPath, selectedLanguage, t]);

  const handleSelectLanguage = useCallback(
    async (option: ScanLanguageOption) => {
      setSelectedLanguage(option);
      setIsLanguageModalVisible(false);
      await storeScanLanguage(option.id);
    },
    [],
  );

  const handleToggleEditing = useCallback(() => {
    setIsEditingText(current => !current);
  }, []);

  const handleChangeRecognizedText = useCallback((value: string) => {
    setRecognizedText(value);
  }, []);

  return (
    <>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Header title={t('scan.screen.title')} />
        {imageUri ? (
          <View style={styles.loadedContainer}>
            <View style={styles.previewWrapper}>
              <ScanPreview
                imageUri={imageUri}
                title={t('scan.preview.title')}
                description={t('scan.preview.description')}
              />
            </View>

            <ScanLanguageSelector
              selectedLanguage={selectedLanguage}
              onPressChange={() => setIsLanguageModalVisible(true)}
            />

            <ScanResultCard
              recognizedText={recognizedText}
              isProcessing={isProcessing}
              error={error}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
              isEditing={isEditingText}
              onToggleEditing={handleToggleEditing}
              onChangeText={handleChangeRecognizedText}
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

      <ScanLanguageModal
        visible={isLanguageModalVisible}
        selectedLanguageId={selectedLanguage?.id ?? null}
        options={SCAN_LANGUAGE_OPTIONS}
        onSelect={handleSelectLanguage}
        onRequestClose={() => setIsLanguageModalVisible(false)}
      />
    </>
  );
};

export default ScanScreen;

const styles = StyleSheet.create(theme => ({
  content: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
  },
  loadedContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'stretch',
    alignContent: 'stretch',
    gap: theme.spacing.md,
  },
  previewWrapper: {
    alignItems: 'center',
  },
}));

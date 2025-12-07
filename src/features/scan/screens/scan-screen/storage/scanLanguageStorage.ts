import AsyncStorage from '@react-native-async-storage/async-storage';

import { ScanLanguageId } from '../constants/scanLanguages';

const STORAGE_KEY = 'scan:textRecognitionLanguage';

export const getStoredScanLanguage = async (): Promise<ScanLanguageId | null> => {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return null;
    }

    if (
      stored === 'english' ||
      stored === 'korean' ||
      stored === 'chinese' ||
      stored === 'japanese' ||
      stored === 'latin'
    ) {
      return stored;
    }

    return null;
  } catch {
    return null;
  }
};

export const storeScanLanguage = async (language: ScanLanguageId) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Silently fail to avoid blocking scans if storage is unavailable.
  }
};

import { TextRecognitionScript } from '@react-native-ml-kit/text-recognition';

export type ScanLanguageId =
  | 'english'
  | 'korean'
  | 'chinese'
  | 'japanese'
  | 'latin';

export type ScanLanguageOption = {
  id: ScanLanguageId;
  script: TextRecognitionScript;
  translationKey: string;
};

export const SCAN_LANGUAGE_OPTIONS: ScanLanguageOption[] = [
  {
    id: 'english',
    script: TextRecognitionScript.LATIN,
    translationKey: 'scan.language.options.english',
  },
  {
    id: 'korean',
    script: TextRecognitionScript.KOREAN,
    translationKey: 'scan.language.options.korean',
  },
  {
    id: 'chinese',
    script: TextRecognitionScript.CHINESE,
    translationKey: 'scan.language.options.chinese',
  },
  {
    id: 'japanese',
    script: TextRecognitionScript.JAPANESE,
    translationKey: 'scan.language.options.japanese',
  },
  {
    id: 'latin',
    script: TextRecognitionScript.LATIN,
    translationKey: 'scan.language.options.latin',
  },
];

export const getLanguageById = (
  id: ScanLanguageId | null,
): ScanLanguageOption | null => {
  if (!id) {
    return null;
  }

  return SCAN_LANGUAGE_OPTIONS.find(option => option.id === id) ?? null;
};

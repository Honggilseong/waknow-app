import { Platform } from 'react-native';

export const SUBSCRIPTION_PRODUCT_IDS: Record<'ios' | 'android', string[]> = {
  ios: ['waknow_premium_monthly'],
  android: ['waknow_premium_monthly'],
};

export const SUBSCRIPTION_PRICE = {
  krw: '₩7,000',
  usd: '$7',
};

export const PREMIUM_RESULT_LIMIT = 100;

export const getDefaultProductId = () =>
  SUBSCRIPTION_PRODUCT_IDS[Platform.OS === 'ios' ? 'ios' : 'android'][0];

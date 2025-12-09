import { Platform } from 'react-native';

export type VerifyPurchasePayload = {
  userId: string;
  receipt: string;
  productId: string;
  packageName?: string;
};

export type VerifyPurchaseResponse = {
  success: boolean;
  platform: 'ios' | 'android';
  status: 'active' | 'expired' | 'grace_period';
  is_pro?: boolean;
  expires_at?: string;
  subscription?: unknown;
};

const VERIFY_PURCHASE_URL =
  'https://foutocgoqcwtqljrnssu.supabase.co/functions/v1/verify-purchase';

const buildPayload = ({
  userId,
  receipt,
  productId,
  packageName,
}: VerifyPurchasePayload) => ({
  user_id: userId,
  platform: Platform.OS === 'ios' ? 'ios' : 'android',
  receipt,
  product_id: productId,
  package_name: packageName,
});

export const verifyPurchase = async (
  payload: VerifyPurchasePayload,
): Promise<VerifyPurchaseResponse> => {
  const response = await fetch(VERIFY_PURCHASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(buildPayload(payload)),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || data?.error) {
    throw new Error(
      data?.error ?? 'Unable to verify purchase with the store backend.',
    );
  }

  return data as VerifyPurchaseResponse;
};

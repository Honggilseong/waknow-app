// import { useCallback, useEffect, useRef, useState } from 'react';
// import { Platform } from 'react-native';
// import DeviceInfo from 'react-native-device-info';
// import {
//   PurchaseError,
//   Subscription,
//   SubscriptionPurchase,
//   endConnection,
//   finishTransaction,
//   flushFailedPurchasesCachedAsPendingAndroid,
//   getSubscriptions,
//   initConnection,
//   purchaseErrorListener,
//   purchaseUpdatedListener,
//   requestSubscription,
// } from 'react-native-iap';

// import { useAuthSession } from '@/features/auth/hooks/useAuthSession';
// import { verifyPurchase, VerifyPurchaseResponse } from '../api/verifyPurchase';
// import {
//   getDefaultProductId,
//   SUBSCRIPTION_PRODUCT_IDS,
// } from '../constants/subscriptionConfig';

// type PurchaseState = 'idle' | 'processing' | 'verifying' | 'verified';

// export type PremiumPurchaseErrorCode =
//   | 'missingUser'
//   | 'missingReceipt'
//   | 'verificationFailed'
//   | 'cancelled'
//   | 'purchaseFailed';

// const normalizePurchaseError = (error?: PurchaseError | null) => {
//   if (!error) {
//     return 'purchaseFailed';
//   }

//   if (error.code === 'E_USER_CANCELLED') {
//     return 'cancelled';
//   }

//   return 'purchaseFailed';
// };

// const resolveProductId = (
//   purchase: SubscriptionPurchase,
//   fallback?: string,
// ) => {
//   if (purchase.productId) {
//     return purchase.productId;
//   }

//   if (Array.isArray(purchase.productIds) && purchase.productIds.length > 0) {
//     return purchase.productIds[0];
//   }

//   return fallback;
// };

// export const usePremiumPurchase = () => {
//   const { session } = useAuthSession();
//   const [products, setProducts] = useState<Subscription[]>([]);
//   const [isReady, setIsReady] = useState(false);
//   const [isLoadingProducts, setIsLoadingProducts] = useState(false);
//   const [isPurchasing, setIsPurchasing] = useState(false);
//   const [purchaseState, setPurchaseState] = useState<PurchaseState>('idle');
//   const [errorCode, setErrorCode] =
//     useState<PremiumPurchaseErrorCode | null>(null);
//   const [verification, setVerification] =
//     useState<VerifyPurchaseResponse | null>(null);

//   const updateListenerRef =
//     useRef<ReturnType<typeof purchaseUpdatedListener> | null>(null);
//   const errorListenerRef =
//     useRef<ReturnType<typeof purchaseErrorListener> | null>(null);

//   const loadSubscriptions = useCallback(async () => {
//     const platform = Platform.OS === 'ios' ? 'ios' : 'android';
//     const productIds = SUBSCRIPTION_PRODUCT_IDS[platform];
//     setIsLoadingProducts(true);
//     setErrorCode(null);

//     try {
//       const list = await getSubscriptions({ skus: productIds });
//       setProducts(list ?? []);
//     } catch (_error) {
//       setErrorCode('purchaseFailed');
//     } finally {
//       setIsLoadingProducts(false);
//     }
//   }, []);

//   const handleVerification = useCallback(
//     async (purchase: SubscriptionPurchase) => {
//       const userId = session?.user?.id;
//       const receipt =
//         Platform.OS === 'ios'
//           ? purchase.transactionReceipt
//           : purchase.purchaseToken;
//       const productId = resolveProductId(
//         purchase,
//         getDefaultProductId() ?? undefined,
//       );

//       if (!userId) {
//         setErrorCode('missingUser');
//         setIsPurchasing(false);
//         setPurchaseState('idle');
//         return;
//       }

//       if (!receipt || !productId) {
//         setErrorCode('missingReceipt');
//         setIsPurchasing(false);
//         setPurchaseState('idle');
//         return;
//       }

//       setErrorCode(null);
//       setPurchaseState('verifying');

//       try {
//         const result = await verifyPurchase({
//           userId,
//           receipt,
//           productId,
//           packageName:
//             Platform.OS === 'android' ? DeviceInfo.getBundleId() : undefined,
//         });

//         setVerification(result);
//         setPurchaseState('verified');
//         await finishTransaction({ purchase, isConsumable: false });
//       } catch (_error) {
//         setErrorCode('verificationFailed');
//         setPurchaseState('idle');
//       } finally {
//         setIsPurchasing(false);
//       }
//     },
//     [session?.user?.id],
//   );

//   const subscribe = useCallback(
//     async (productId?: string) => {
//       if (!isReady) {
//         setErrorCode('purchaseFailed');
//         return;
//       }

//       const targetProductId =
//         productId || products[0]?.productId || getDefaultProductId();

//       if (!targetProductId) {
//         setErrorCode('purchaseFailed');
//         return;
//       }

//       setErrorCode(null);
//       setIsPurchasing(true);
//       setPurchaseState('processing');

//       try {
//         await requestSubscription({ sku: targetProductId });
//       } catch (_error) {
//         setErrorCode('purchaseFailed');
//         setIsPurchasing(false);
//         setPurchaseState('idle');
//       }
//     },
//     [isReady, products],
//   );

//   useEffect(() => {
//     let isMounted = true;

//     const setup = async () => {
//       try {
//         await initConnection();
//         if (Platform.OS === 'android') {
//           await flushFailedPurchasesCachedAsPendingAndroid();
//         }

//         if (!isMounted) {
//           return;
//         }

//         setIsReady(true);
//         await loadSubscriptions();
//       } catch (_error) {
//         if (isMounted) {
//           setErrorCode('purchaseFailed');
//         }
//       }
//     };

//     setup();

//     updateListenerRef.current = purchaseUpdatedListener(
//       purchase => handleVerification(purchase as SubscriptionPurchase),
//     );

//     errorListenerRef.current = purchaseErrorListener(error => {
//       const normalized = normalizePurchaseError(error);
//       setErrorCode(normalized as PremiumPurchaseErrorCode);
//       setIsPurchasing(false);
//       setPurchaseState('idle');
//     });

//     return () => {
//       isMounted = false;
//       updateListenerRef.current?.remove();
//       errorListenerRef.current?.remove();
//       endConnection();
//     };
//   }, [handleVerification, loadSubscriptions]);

//   return {
//     products,
//     isReady,
//     isLoadingProducts,
//     isPurchasing,
//     purchaseState,
//     errorCode,
//     verification,
//     subscribe,
//     reloadProducts: loadSubscriptions,
//     clearError: () => setErrorCode(null),
//   };
// };

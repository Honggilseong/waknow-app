// import React, { useMemo } from 'react';
// import { View } from 'react-native';
// import { StyleSheet, useUnistyles } from 'react-native-unistyles';
// import { useTranslation } from 'react-i18next';
// import { SparkleIcon } from 'phosphor-react-native';

// import { Header, ScrollView, Text, Card } from '@/components';
// import { PremiumPlanCard } from './components/PremiumPlanCard';
// import { PremiumFeatureList } from './components/PremiumFeatureList';
// import {
//   PremiumPurchaseErrorCode,
//   usePremiumPurchase,
// } from '../hooks/usePremiumPurchase';
// import {
//   PREMIUM_RESULT_LIMIT,
//   SUBSCRIPTION_PRICE,
// } from '../constants/subscriptionConfig';

// const PremiumScreen = () => {
//   const { t } = useTranslation();
//   const { theme } = useUnistyles();
//   const {
//     products,
//     isReady,
//     isPurchasing,
//     purchaseState,
//     errorCode,
//     verification,
//     subscribe,
//     clearError,
//   } = usePremiumPurchase();

//   const price = useMemo(() => {
//     const localized = products?.[0];
//     const primary = localized?.localizedPrice ?? SUBSCRIPTION_PRICE.krw;
//     const usd =
//       localized?.priceCurrencyCode === 'USD'
//         ? localized.localizedPrice
//         : SUBSCRIPTION_PRICE.usd;

//     return { primary, usd };
//   }, [products]);

//   const heroDescription = useMemo(
//     () => [
//       t('premium.description.line1'),
//       t('premium.description.line2', { count: PREMIUM_RESULT_LIMIT }),
//     ],
//     [t],
//   );

//   const featureList = useMemo(
//     () => [
//       t('premium.features.results', { count: PREMIUM_RESULT_LIMIT }),
//       t('premium.features.history'),
//     ],
//     [t],
//   );

//   const statusMessage = useMemo(() => {
//     if (purchaseState === 'verifying') {
//       return t('premium.status.verifying');
//     }

//     if (purchaseState === 'verified') {
//       return t('premium.status.verified');
//     }

//     if (verification?.status === 'active') {
//       return t('premium.status.active');
//     }

//     return null;
//   }, [purchaseState, t, verification?.status]);

//   const errorMessage = useMemo(() => {
//     if (!errorCode) {
//       return null;
//     }

//     const map: Record<PremiumPurchaseErrorCode, string> = {
//       missingUser: t('premium.errors.missingUser'),
//       missingReceipt: t('premium.errors.missingReceipt'),
//       verificationFailed: t('premium.errors.verification'),
//       cancelled: t('premium.errors.cancelled'),
//       purchaseFailed: t('premium.errors.generic'),
//     };

//     return map[errorCode];
//   }, [errorCode, t]);

//   const handleSubscribe = () => {
//     clearError();
//     subscribe();
//   };

//   const isCtaDisabled =
//     !isReady || isPurchasing || purchaseState === 'verifying';

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Header title={t('premium.title')} showBackButton />

//       <Card style={styles.heroCard}>
//         <View style={styles.heroHeader}>
//           <View style={styles.heroIcon}>
//             <SparkleIcon
//               size={24}
//               color={theme.colors.primary}
//               weight="fill"
//             />
//           </View>
//           <View style={styles.heroText}>
//             <Text size="xl" weight="bold">
//               {t('premium.headline')}
//             </Text>
//             <Text color="secondary" size="sm">
//               {t('premium.subHeadline')}
//             </Text>
//           </View>
//         </View>

//         <PremiumFeatureList items={featureList} />
//       </Card>

//       <PremiumPlanCard
//         localPrice={price.primary}
//         usdPrice={price.usd}
//         descriptionLines={heroDescription}
//         ctaLabel={
//           isPurchasing || purchaseState === 'verifying'
//             ? t('premium.cta.processing')
//             : t('premium.cta.subscribe')
//         }
//         onSubscribe={handleSubscribe}
//         disabled={isCtaDisabled}
//       />

//       {statusMessage && (
//         <Text color="success" weight="medium" style={styles.statusText}>
//           {statusMessage}
//         </Text>
//       )}

//       {errorMessage && (
//         <Text color="danger" weight="medium" style={styles.statusText}>
//           {errorMessage}
//         </Text>
//       )}
//     </ScrollView>
//   );
// };

// export default PremiumScreen;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     paddingBottom: theme.spacing.xl,
//     gap: theme.spacing.lg,
//   },
//   heroCard: {
//     gap: theme.spacing.md,
//   },
//   heroHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: theme.spacing.sm,
//   },
//   heroIcon: {
//     width: 40,
//     height: 40,
//     borderRadius: theme.radius.md,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: theme.colors.background,
//   },
//   heroText: {
//     flex: 1,
//     gap: 4,
//   },
//   statusText: {
//     textAlign: 'center',
//     paddingHorizontal: theme.spacing.lg,
//   },
// }));

import { View, Text } from 'react-native';
import React from 'react';

const PremiumScreen = () => {
  return (
    <View>
      <Text>PremiumScreen</Text>
    </View>
  );
};

export default PremiumScreen;

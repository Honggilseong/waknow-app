// src/navigation/HomeStack.tsx
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeStackParamList } from './types';

import HomeScreen from '@/features/home/screens/HomeScreen';
import { ProductResultScreen } from '@/features/common/screens/product-result/ProductResultScreen';
import PremiumScreen from '@/features/subscription/screens/PremiumScreen';
import AnalysisHistoryScreen from '@/features/profile/screens/analysis-history/AnalysisHistoryScreen';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen
        name="AnalysisHistoryScreen"
        component={AnalysisHistoryScreen}
      />
      <Stack.Screen name="PremiumScreen" component={PremiumScreen} />
      <Stack.Screen
        name="ProductResultScreen"
        component={ProductResultScreen}
      />
    </Stack.Navigator>
  );
}

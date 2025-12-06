// src/navigation/ProfileStack.tsx
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProfileStackParamList } from './types';

import SettingsScreen from '@/features/profile/screens/settings/SettingsScreen';
import ProfileScreen from '@/features/profile/screens/ProfileScreen';
import AddAllergyScreen from '@/features/profile/screens/add-allergy/AddAllergyScreen';
import AnalysisHistoryScreen from '@/features/profile/screens/analysis-history/AnalysisHistoryScreen';
import { ProductResultScreen } from '@/features/common/screens/product-result/ProductResultScreen';

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export default function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
      <Stack.Screen
        name="AnalysisHistoryScreen"
        component={AnalysisHistoryScreen}
      />
      <Stack.Screen name="AddAllergyScreen" component={AddAllergyScreen} />
      <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
      <Stack.Screen
        name="ProductResultScreen"
        component={ProductResultScreen}
      />
    </Stack.Navigator>
  );
}

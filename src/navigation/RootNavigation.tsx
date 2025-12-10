// src/navigation/RootNavigation.tsx
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import HomeStack from './HomeStack';
import ProfileStack from './ProfileStack';
import ScanStack from './ScanStack';
import { BottomTabBar } from './components/BottomTabBar';
import {
  RootStackParamList,
  RootTabParamList,
  AuthStackParamList,
} from './types';
import LoginScreen from '@/features/auth/screens/LoginScreen';
import { useAuthSession } from '@/features/auth/hooks/useAuthSession';
import { useSyncProfileOnAuth } from '@/features/auth/hooks/useSyncProfileOnAuth';
import { useResetQueryCacheOnAuthChange } from '@/features/auth/hooks/useResetQueryCacheOnAuthChange';
import TermsOfServiceScreen from '@/features/auth/screens/TermsOfServiceScreen';
import PrivacyPolicyScreen from '@/features/auth/screens/PrivacyPolicyScreen';

const Tab = createBottomTabNavigator<RootTabParamList>();
const RootStack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();

const MainTabs = () => {
  const { t } = useTranslation();
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={props => <BottomTabBar {...props} />}
    >
      <Tab.Screen
        name="HomeStack"
        component={HomeStack}
        options={{ title: t('navigation.home') }}
      />
      <Tab.Screen
        name="ScanStack"
        component={ScanStack}
        options={{ title: t('navigation.scan') }}
      />
      <Tab.Screen
        name="ProfileStack"
        component={ProfileStack}
        options={{ title: t('navigation.profile') }}
      />
    </Tab.Navigator>
  );
};

const AuthRoutes = () => (
  <AuthStack.Navigator screenOptions={{ headerShown: false }}>
    <AuthStack.Screen name="Login" component={LoginScreen} />
    <AuthStack.Screen
      name="TermsOfService"
      component={TermsOfServiceScreen}
    />
    <AuthStack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} />
  </AuthStack.Navigator>
);

export default function RootNavigation() {
  const { session, isLoading } = useAuthSession();
  useSyncProfileOnAuth(session);
  useResetQueryCacheOnAuthChange(session);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      {session ? (
        <RootStack.Screen name="Main" component={MainTabs} />
      ) : (
        <RootStack.Screen name="Auth" component={AuthRoutes} />
      )}
    </RootStack.Navigator>
  );
}

// src/navigation/types.ts
import {
  NavigatorScreenParams,
  CompositeScreenProps,
} from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { Ingredient } from '@/features/common/screens/product-result/components/ingredients/mockData';

export type ProductResultParams = {
  ingredients?: Ingredient[];
  productName?: string;
  sessionId?: string;
};

export type HomeStackParamList = {
  HomeScreen: undefined;
  ProductResultScreen: ProductResultParams;
  ProfileScreen: undefined;
  PremiumScreen: undefined;
  AnalysisHistoryScreen: undefined;
};

export type ProfileStackParamList = {
  ProfileScreen: undefined;
  AnalysisHistoryScreen: undefined;
  AddAllergyScreen: undefined;
  SettingsScreen: undefined;
  ProductResultScreen: ProductResultParams;
};

export type ScanStackParamList = {
  ScanScreen: { imageUri?: string } | undefined;
  CameraCapture: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  TermsOfService: undefined;
  PrivacyPolicy: undefined;
};

export type RootTabParamList = {
  HomeStack: NavigatorScreenParams<HomeStackParamList>;
  ScanStack: NavigatorScreenParams<ScanStackParamList>;
  ProfileStack: NavigatorScreenParams<ProfileStackParamList>;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<RootTabParamList>;
};

export type RootStackScreenProps<T extends keyof RootTabParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<RootTabParamList, T>,
    NativeStackScreenProps<
      HomeStackParamList & ProfileStackParamList & ScanStackParamList
    >
  >;

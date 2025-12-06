// src/navigation/hooks.ts
import {
  NavigationProp,
  useNavigation,
  RouteProp,
  useRoute,
} from '@react-navigation/native';
import {
  HomeStackParamList,
  ProfileStackParamList,
  ScanStackParamList,
  RootTabParamList,
} from './types';

type AppNavigationParamList = HomeStackParamList &
  ProfileStackParamList &
  ScanStackParamList &
  RootTabParamList;

export const useAppNavigation = () =>
  useNavigation<NavigationProp<AppNavigationParamList>>();

export function useAppRoute<T extends keyof AppNavigationParamList>() {
  return useRoute<RouteProp<AppNavigationParamList, T>>();
}

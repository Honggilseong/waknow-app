// src/navigation/ScanStack.tsx
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ScanStackParamList } from './types';

import ScanScreen from '@/features/scan/screens/scan-screen';
import CameraCaptureScreen from '@/features/scan/screens/CameraCaptureScreen';

const Stack = createNativeStackNavigator<ScanStackParamList>();

export default function ScanStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ScanScreen" component={ScanScreen} />
      <Stack.Screen name="CameraCapture" component={CameraCaptureScreen} />
    </Stack.Navigator>
  );
}

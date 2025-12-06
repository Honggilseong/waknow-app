import { PropsWithChildren, useEffect } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import {
  QueryClientProvider,
  focusManager,
} from '@tanstack/react-query';

import { queryClient } from './queryClient';

const onAppStateChange = (status: AppStateStatus) => {
  focusManager.setFocused(status === 'active');
};

export const QueryProvider = ({ children }: PropsWithChildren) => {
  useEffect(() => {
    const subscription = AppState.addEventListener('change', onAppStateChange);

    return () => subscription.remove();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

import { ScrollView as RNScrollView, ScrollViewProps } from 'react-native';
import React from 'react';
import { CommonSafeArea } from './CommonSafeArea';

type ScrollViewPropsWithChildren = ScrollViewProps & {
  children: React.ReactNode;
};

export const ScrollView = ({
  children,
  contentContainerStyle,
  ...rest
}: ScrollViewPropsWithChildren) => {
  return (
    <CommonSafeArea>
      <RNScrollView
        {...rest}
        contentContainerStyle={[{ flexGrow: 1 }, contentContainerStyle]}
      >
        {children}
      </RNScrollView>
    </CommonSafeArea>
  );
};

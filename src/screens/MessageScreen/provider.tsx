import constate from 'constate';
import {useSharedValue} from 'react-native-reanimated';
import React, {memo, useMemo} from 'react';
import {View} from 'react-native';

const provider = () => {
  const topInset = useSharedValue(0);
  const scrollOffset = useSharedValue(0);

  return useMemo(
    () => ({
      topInset,
      scrollOffset
    }),
    [],
  );
};

export const [MessageProvider, useMessageProvider] = constate(provider, v => v);

export const TopInsetTagUserView = memo(() => {
  const {topInset} = useMessageProvider();

  return (
    <View
      onLayout={e => {
        // @ts-ignore
        e.currentTarget.measure((_, __, ___, ____, _____, py) => {
          topInset.value = py;
        });
      }}
      style={{
        height: 0,
      }}
    />
  );
});

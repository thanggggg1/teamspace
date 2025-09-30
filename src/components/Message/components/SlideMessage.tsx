import React, {memo, PropsWithChildren} from 'react';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import Animated, {useSharedValue} from 'react-native-reanimated';

interface Props extends PropsWithChildren {}

export const SlideMessage = memo(({children}: Props) => {
  const touchStart = useSharedValue({x: 0, y: 0});



  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View>{children}</Animated.View>
    </GestureDetector>
  );
});

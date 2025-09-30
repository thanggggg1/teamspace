import React, {memo, useCallback, useEffect} from 'react';
import Animated, {
  AnimateProps,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import {LayoutChangeEvent, View, ViewProps} from 'react-native';

export const Transition = memo(
  ({deps, ...rest}: {deps: any[]} & AnimateProps<ViewProps>) => {
    const contentHeight = useSharedValue(0);
    const contentWidth = useSharedValue(0);

    const aHeight = useSharedValue(0);
    const aWidth = useSharedValue(0);

    const animatedStyle = useAnimatedStyle(
      () => ({
        width: aWidth.value,
        aHeight: aHeight.value,
      }),
      [],
    );

    const onLayout = useCallback((e: LayoutChangeEvent) => {
      contentHeight.value = e.nativeEvent.layout.height;
      contentWidth.value = e.nativeEvent.layout.width;
    }, []);

    useEffect(() => {}, []);

    return (
      <Animated.View {...rest}>
        <Animated.View style={{overflow: 'scroll'}} onLayout={onLayout}>
          {rest.children}
        </Animated.View>
      </Animated.View>
    );
  },
);

import React, {memo, useCallback, useEffect} from 'react';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {View} from 'react-native';
import {EReaction, Reaction, useZustand} from '@true/core';

export const [
  useAnimatedReaction,
  getAnimatedReaction,
  setAnimatedReaction,
  animatedReactionListener,
] = useZustand<EReaction | null>(null);

export const [, , setAnimatedReactionLayout, animatedReactionLayoutListener] =
  useZustand<{x: number; y: number}>({x: 0, y: 0});

export const MyAnimatedReaction = memo(() => {
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);
  const top = useSharedValue(0);
  const left = useSharedValue(0);
  const reaction = useAnimatedReaction();

  const runAnimation = useCallback(() => {
    scale.value = 0;
    opacity.value = 0;
    scale.value = withTiming(2, {duration: 1000});
    opacity.value = withTiming(1, {duration: 300});
  }, []);

  useEffect(() => {
    animatedReactionListener(value => {
      runAnimation();
    });
    animatedReactionLayoutListener(_layout => {
      top.value = _layout.y;
      left.value = _layout.x;
    });
  }, []);

  const animatedStyle = useAnimatedStyle(
    () => ({
      opacity: interpolate(scale.value, [0, 1.8, 2], [0, 1, 0]),
      top: top.value,
      left: left.value,
      transform: [
        {
          translateY: interpolate(scale.value, [0, 2], [1, -50]),
        },
        {
          scale: interpolate(scale.value, [0, 2], [1, 2]),
        },
      ],
    }),
    [],
  );

  if (!reaction) return null;

  return (
    <View
      pointerEvents={'none'}
      style={{
        position: 'absolute',
        overflow: 'visible',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100%',
        height: '100%',
        zIndex: 99,
      }}>
      <Animated.Image
        style={[animatedStyle, {height: 17, width: 17, position: 'absolute'}]}
        source={reaction ? Reaction.getReactionImage(reaction) : null}
      />
    </View>
  );
});

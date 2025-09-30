import React, {memo} from 'react';
import {styled} from '@true/core';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import {ViewStyle} from 'react-native';
import {IC_SQUARE_CHECKBOX} from '@/assets';

export const UICheckbox = memo(
  ({
    value,
    size = 24,
    style,
  }: {
    value: SharedValue<boolean>;
    size?: number;
    style?: ViewStyle;
  }) => {
    const animatedStyle = useAnimatedStyle(
      () => ({
        opacity: value.value
          ? withTiming(1, {duration: 100})
          : withTiming(0, {duration: 100}),
      }),
      [value],
    );

    return (
      <SContainer style={style} size={size}>
        <STick source={IC_SQUARE_CHECKBOX} size={size} style={animatedStyle} />
      </SContainer>
    );
  },
);

const SContainer = styled.View<{size: number}>`
  height: ${p => (p.size * 17) / 24 - 0.5}px;
  width: ${p => (p.size * 17) / 24 - 0.5}px;
  border-width: 1px;
  border-radius: ${p => p.size / 17}px;
  border-color: ${p => p.theme.neutral2};
  align-items: center;
  justify-content: center;
`;

const STick = styled(Animated.Image)<{size: number}>`
  height: ${p => p.size}px;
  width: ${p => p.size}px;
`;

import React, {memo} from 'react';
import {styled, useTheme} from '@true/core';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import {ViewStyle} from 'react-native';
import {IC_OUTLINED_CHECK} from '@true/asset';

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
    const theme = useTheme();
    const animatedStyle = useAnimatedStyle(
      () => ({
        opacity: value.value
          ? withTiming(1, {duration: 100})
          : withTiming(0, {duration: 100}),
        tintColor: value.value
          ? withTiming(theme.white, {duration: 100})
          : withTiming(theme.black, {duration: 100}),
      }),
      [value],
    );
    const animatedContainerStyle = useAnimatedStyle(
      () => ({
        backgroundColor: value.value
          ? withTiming(theme.blue1, {duration: 100})
          : withTiming(theme.white, {duration: 100}),
        borderColor: value.value ? theme.blue1 : theme.neutral2,
      }),
      [value],
    );

    return (
      <SContainer style={[style, animatedContainerStyle]} size={size}>
        <STick source={IC_OUTLINED_CHECK} size={size} style={animatedStyle} />
      </SContainer>
    );
  },
);

const SContainer = styled(Animated.View)<{size: number}>`
  height: ${p => (p.size * 17) / 24 - 0.5}px;
  width: ${p => (p.size * 17) / 24 - 0.5}px;
  border-width: 1px;
  border-radius: ${p => p.size / 17}px;
  align-items: center;
  justify-content: center;
`;

const STick = styled(Animated.Image)<{size: number}>`
  height: ${p => p.size - 8}px;
  width: ${p => p.size - 8}px;
`;

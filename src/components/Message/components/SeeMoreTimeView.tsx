import React, {memo} from 'react';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import {styled} from '@true/core';
import {UIText} from '@true/ui';
import moment from 'moment';

export const SeeMoreTimeView = memo(
  ({
    visible,
    since,
  }: {
    visible: SharedValue<boolean>;
    since: number | undefined;
  }) => {
    const animatedStyle = useAnimatedStyle(
      () => ({
        marginTop: visible.value ? withTiming(0) : withTiming(-20),
        opacity: visible.value ? withTiming(1) : withTiming(0),
      }),
      [],
    );

    if (!since) return null;
    return (
      <SAnimatedView style={animatedStyle}>
        <SText>Send at {moment(since, 'X').format('HH:mm')}</SText>
      </SAnimatedView>
    );
  },
);

const SAnimatedView = styled(Animated.View)`
  overflow: hidden;
  height: 20px;
  z-index: -1;
`;
const SText = styled(UIText.CaptionMedium400)`
  color: ${p => p.theme.neutral2};
`;

import {styled} from '@true/core';
import React, {memo} from 'react';
import Animated, {SharedValue, useAnimatedStyle} from 'react-native-reanimated';
import {MAX_HEIGHT_POST} from '@inside/components/PostThumbnail';
import {Pressable} from 'react-native';
import {hexToRgbA} from '@inside/utils';
import LinearGradient from 'react-native-linear-gradient';
import {UIText} from '@true/ui';

interface ButtonHTMLExtendProps {
  onPress: () => void;
  height_content: SharedValue<number>;
  maxHeight?: number;
  isPinned?: boolean;
}

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(Pressable);

export const ButtonHTMLExtend = memo(function (props: ButtonHTMLExtendProps) {
  const {onPress, height_content, maxHeight, isPinned} = props;

  const animatedStyle = useAnimatedStyle(() => {
    return {
      display:
        height_content.value < (maxHeight ? maxHeight : MAX_HEIGHT_POST)
          ? 'none'
          : 'flex',
    };
  }, []);

  return (
    <>
      <SWrapper style={animatedStyle} onPress={onPress}>
        <STextMore>See more</STextMore>
      </SWrapper>
      <SBlurWrapper style={animatedStyle} isPinned={isPinned}>
        <LinearGradient
          colors={[
            hexToRgbA('#ffffff00', 0),
            hexToRgbA('#ffffffc9', 0.2188),
            hexToRgbA('#ffffff', 0.6667),
            hexToRgbA('#ffffff', 1),
          ]}
          style={{
            height: '100%',
            width: '100%',
          }}
        />
      </SBlurWrapper>
    </>
  );
});

const SWrapper = styled(AnimatedTouchableOpacity)`
  width: 100%;
  align-items: center;
  justify-content: center;
  background-color: ${p => p.theme.backgroundColor};
  overflow: hidden;
  height: 32px;
`;
const STextMore = styled(UIText.BodyMedium500)`
  color: ${p => p.theme.neutral2};
`;

const SBlurWrapper = styled(Animated.View)<{isPinned?: boolean}>`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 22px;
  height: 27px;
`;

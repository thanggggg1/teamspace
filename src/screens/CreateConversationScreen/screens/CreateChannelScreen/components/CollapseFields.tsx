import React, {memo, PropsWithChildren, useCallback, useRef} from 'react';
import {Fonts, IC_ARROW, styled} from '@true/core';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {LayoutChangeEvent, Text} from 'react-native';
import {CollapseView} from '@true/ui';

const timing = (value: number) => {
  'worklet';
  return withTiming(value, {duration: 200});
};
interface Props extends PropsWithChildren {}

export const CollapseFields = memo(({children}: Props) => {
  const visible = useSharedValue(false);
  const rotate = useSharedValue(0);

  const animatedIconStyle = useAnimatedStyle(
    () => ({
      transform: [
        {
          rotateX: rotate.value + 'deg',
        },
        {
          rotateZ: '90deg',
        },
      ],
    }),
    [],
  );

  const onPress = useCallback(() => {
    visible.value = !visible.value;
    rotate.value = !visible.value ? timing(-180) : timing(0);
  }, []);

  return (
    <SContainer>
      <SRow activeOpacity={0.8} onPress={onPress}>
        <STitle>Additional preferences</STitle>
        <SIcon style={animatedIconStyle} source={IC_ARROW} />
      </SRow>
      <SCollapseView visible={visible} behavior={'margin'}>
        {children}
      </SCollapseView>
    </SContainer>
  );
});

const SContainer = styled.View`
  background-color: ${p => p.theme.backgroundColor};
  overflow: hidden;
`;
const SRow = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  padding: 12px 16px;
  background-color: ${p => p.theme.backgroundColor};
  z-index: 1;
`;
const STitle = styled.Text`
  color: ${p => p.theme.neutral1};
  flex: 1;
  font-family: ${Fonts.Medium};
  font-size: 16px;
  line-height: 24px;
`;
const SIcon = styled(Animated.Image)`
  width: 17px;
  height: 17px;
`;

const SCollapseView = styled(CollapseView)`
  padding: 0 16px;
`;

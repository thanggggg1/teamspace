import React, {memo, PropsWithChildren, useCallback} from 'react';
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {Colors, Fonts, IC_ARROW, styled} from '@true/core';
import {UIButton, CollapseView, UITextStyle} from '@true/ui';
import {ReText} from 'react-native-redash';
import {View} from 'react-native';
import {Icons} from '@true/asset';

const timing = (value: number) => {
  'worklet';
  return withTiming(value, {duration: 200});
};
export const CollapseItem = memo(({children}: PropsWithChildren) => {
  const visible = useSharedValue(false);
  const fixHeight = useSharedValue(0);

  const moreText = useDerivedValue(
    () => (!visible.value ? 'Show more 3 channel types' : 'Show less'),
    [],
  );
  const onShowMorePress = useCallback(() => {
    visible.value = !visible.value;
  }, []);

  const animatedStyle = useAnimatedStyle(
    () => ({
      height: visible.value ? timing(fixHeight.value) : timing(0),
      opacity: visible.value ? timing(1) : timing(0),
    }),
    [],
  );
  const animatedIconStyle = useAnimatedStyle(
    () => ({
      transform: [{rotate: (!visible.value ? 180 : 0) + 'deg'}],
    }),
    [],
  );
  return (
    <>
      <CollapseView visible={visible} behavior={'height'}>
        {children}
      </CollapseView>
      <SShowMoreBtn hitSlop={20} onPress={onShowMorePress}>
        <SReText
          style={UITextStyle.body_medium_500}
          pointerEvents={'none'}
          text={moreText as any}
        />
        <SArrowIcon
          style={animatedIconStyle}
          source={Icons.Filled.CHEVRON_UP_SMALL}
        />
      </SShowMoreBtn>
    </>
  );
});

const SShowMoreBtn = styled.TouchableOpacity`
  padding: 12px 16px;
  flex-direction: row;
  align-items: center;
  z-index: 99;
`;
const SReText = styled(ReText)`
  padding: 0;
  margin: 0;
  color: ${Colors.blue1};
`;
const SArrowIcon = styled(Animated.Image)`
  height: 24px;
  width: 24px;
  margin-top: 8px;
  tint-color: ${Colors.blue1};
  margin-left: 4px;
`;

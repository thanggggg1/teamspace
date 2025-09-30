import React, {memo, ReactNode} from 'react';
import {AnimatedStatusBar, UIText, UITextStyle} from '@true/ui';
import {TouchableOpacity, View} from 'react-native';
import {Colors, styled} from '@true/core';
import Animated, {
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useDerivedValue,
} from 'react-native-reanimated';
import {useStatusBarColor} from '@/hooks';
import {useAnimatedSafeAreaInsets} from 'react-native-safe-area-context';
import {IC_SEARCH} from '@/assets';

export const TOP_HEIGHT = 52;
export const HEADER_HEIGHT = 100;

export const AnimatedHeader = memo(function AnimatedHeader({
  animatedOffset,
  LeftComponent,
  RightComponent,
  title,
  onSearchPress,
}: {
  animatedOffset: SharedValue<number>;
  LeftComponent: ReactNode;
  RightComponent: ReactNode;
  title: string;
  onSearchPress: () => void;
}) {
  useStatusBarColor('light');

  const {aTop} = useAnimatedSafeAreaInsets();

  const animatedHeight = useDerivedValue(() => {
    return interpolate(
      animatedOffset.value,
      [1, 0],
      [TOP_HEIGHT + aTop.value, HEADER_HEIGHT + aTop.value],
    );
  }, []);

  const animatedStyles = useAnimatedStyle(
    () => ({
      height: animatedHeight.value,
    }),
    [],
  );

  const aTextStyle = useAnimatedStyle(
    () => ({
      opacity: interpolate(animatedOffset.value, [0, 1], [1, 0]),
    }),
    [],
  );

  return (
    <>
      <STopView>
        <AnimatedStatusBar />
        <View style={{height: TOP_HEIGHT}} />
      </STopView>
      <SEmptyHeader style={animatedStyles}>
        <AnimatedStatusBar />
        <SView>
          {LeftComponent}
          <SText style={[aTextStyle, UITextStyle.header_large]}>{title}</SText>
          {RightComponent}
        </SView>
        <FakeSearchBar
          onSearchPress={onSearchPress}
          animatedOffset={animatedOffset}
        />
      </SEmptyHeader>
    </>
  );
});

const STopView = styled.View``;
const SEmptyHeader = styled(Animated.View)`
  background-color: ${p => p.theme.primaryColor};
  position: absolute;
  z-index: 9999;
  width: 100%;
`;
const SView = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 0 16px;
  height: ${TOP_HEIGHT}px;
`;
const SText = styled(Animated.Text)`
  color: ${Colors.white};
  flex: 1;
  text-align: center;
`;

export const FakeSearchBar = memo(
  ({
    animatedOffset,
    onSearchPress,
  }: {
    animatedOffset: SharedValue<number>;
    onSearchPress: () => void;
  }) => {
    const animatedStyle = useAnimatedStyle(
      () => ({
        left: interpolate(animatedOffset.value, [0, 1], [0, 48]) + 16,
        right: interpolate(animatedOffset.value, [0, 1], [0, 36]) + 16,
      }),
      [],
    );

    return (
      <SSearchContainer
        style={animatedStyle}
        activeOpacity={0.9}
        onPress={onSearchPress}>
        <SSearchText>Search for conversations...</SSearchText>
        <SSearchIcon source={IC_SEARCH} />
      </SSearchContainer>
    );
  },
);

const ATouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

const SSearchContainer = styled(ATouchableOpacity)`
  position: absolute;
  background-color: ${p => p.theme.neutral8};
  height: 36px;
  padding: 0px 12px;
  align-items: center;
  justify-content: space-between;
  border-radius: 8px;
  flex-direction: row;
  bottom: 8px;
  z-index: 999;
`;
const SSearchText = styled(UIText.BodyMedium400)`
  color: ${Colors.neutral2};
`;
const SSearchIcon = styled.Image`
  height: 24px;
  width: 24px;
  tint-color: ${p => p.theme.neutral2};
`;

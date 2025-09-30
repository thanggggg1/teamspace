import {memo, useCallback, useRef} from 'react';
import {styled, useTheme} from '@true/core';
import {CollapseView, UIButton, UIText, UITextStyle} from '@true/ui';
import {
  Dimensions,
  FlatList,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {
  IC_OUTLINED_CHECK,

  IC_OUTLINED_PALETTE, Icons
} from "@true/asset";
import {useStyledUpdate} from '@inside/screens/CreateStyledUpdateScreen/provider';
import {OpacityPicker} from './OpacityPicker';
import {BottomSheetStyledUpdate} from '@inside/screens/CreateStyledUpdateScreen/BottomSheetStyledUpdate';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {StyleColors} from '@inside/services/BgTemplateService';

const BgItem = memo(
  ({
    item,
    selectedColor,
    isBottomSheet,
  }: {
    item: string;
    isBottomSheet?: boolean;
    selectedColor: SharedValue<string>;
  }) => {
    const theme = useTheme();
    const animatedStyle = useAnimatedStyle(
      () => ({
        borderColor:
          selectedColor.value === item ? theme.primaryColor : 'transparent',
      }),
      [item, theme],
    );

    const onPress = useCallback(() => {
      selectedColor.value = item;
    }, [item]);

    return (
      <TouchableOpacity onPress={onPress}>
        <ItemPress
          isBottomSheet={isBottomSheet}
          color={item}
          style={animatedStyle}
        />
      </TouchableOpacity>
    );
  },
);

interface Props {}

const {width: DWidth} = Dimensions.get('screen');

export const StylePicker = memo(({}: Props) => {
  const visible = useSharedValue(true);
  const bottomSheetRef = useRef<BottomSheetModal | null>(null);
  const {selectedColor} = useStyledUpdate();

  const animatedRotate = useDerivedValue(() =>
    withTiming(interpolate(visible.value ? 1 : 0, [0, 1], [-180, 0])),
  );

  const animatedRightImageStyle = useAnimatedStyle(() => {
    return {
      transform: [{rotateZ: `${animatedRotate.value}deg`}],
    };
  });

  const onExpand = useCallback(() => {
    visible.value = !visible.value;
  }, []);

  const renderItem = useCallback(
    (item: string, index: number) => (
      <BgItem
        isBottomSheet
        item={item}
        key={item}
        selectedColor={selectedColor}
      />
    ),
    [selectedColor],
  );

  const _renderItem = useCallback(
    ({item, index}: {item: string; index: number}) => (
      <BgItem item={item} key={item} selectedColor={selectedColor} />
    ),
    [selectedColor],
  );

  return (
    <SWrapper>
      <SSettingsBtn
        rightImageStyle={animatedRightImageStyle}
        onPress={onExpand}
      />
      <CollapseView visible={visible} behavior={'height'}>
        <SContainer>
          <SText>Background color</SText>
          <SColorContainer>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {StyleColors.map((item, index) => (
                <BgItem item={item} key={index} selectedColor={selectedColor} />
              ))}
            </ScrollView>
            <SPaletteBtn onPress={() => bottomSheetRef.current?.present()} />
          </SColorContainer>
          <OpacityPicker />
        </SContainer>
      </CollapseView>
      <BottomSheetStyledUpdate
        name={'color'}
        titleHeader={'Choose background template'}
        ref={bottomSheetRef}
        items={StyleColors}
        renderItem={renderItem}
        snapPoints={['50%']}
      />
    </SWrapper>
  );
});

const SWrapper = styled.View`
  background-color: ${p => p.theme.backgroundColor};
  margin-top: 8px;
  padding: 12px 0;
  flex: 1;
`;

const SSettingsBtn = styled(UIButton).attrs(p => ({
  textStyle: {
    ...UITextStyle.body_large_500,
    color: p.theme.neutral1,
    flex: 1,
  },
  title: 'Advanced settings',
  rightSource: Icons.Outlined.CHEVRON_DOWN_SMALL,
  rightImageSize: 24,
}))`
  padding: 0 16px;
  flex: 1;
`;

const SContainer = styled.View`
  flex: 1;
  margin-top: 16px;
  padding: 0 16px;
`;

const SColorContainer = styled.View`
  flex: 1;
  flex-direction: row;
  height: 56px;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
`;

const SPaletteBtn = styled(UIButton).attrs(p => ({
  source: IC_OUTLINED_PALETTE,
  imageSize: 24,
}))`
  width: 32px;
  height: 32px;
  border-radius: 100px;
  border: 1px solid ${p => p.theme.neutral6};
  background-color: ${p => p.theme.neutral6};
  align-items: center;
  justify-content: center;
  margin: 0 8px;
`;

const SText = styled(UIText.BodyMedium400)`
  color: ${p => p.theme.neutral1};
  flex: 1;
`;

const ItemPress = styled(Animated.View)<{
  color: string;
  isBottomSheet?: boolean;
}>`
  width: ${p => (p.isBottomSheet ? (DWidth - 16 * 2 - 8 * 4) / 5 : 31)}px;
  height: ${p => (p.isBottomSheet ? (DWidth - 16 * 2 - 8 * 4) / 5 : 31)}px;
  border-width: 1px;
  background-color: ${p => p.color || p.theme.primaryColor};
  align-items: center;
  justify-content: center;
  border-radius: ${p => (p.isBottomSheet ? 12 : 100)}px;
  margin-right: ${p => (p.isBottomSheet ? 8 : 4)}px;
  margin-bottom: ${p => (p.isBottomSheet ? 4 : 0)}px;
`;

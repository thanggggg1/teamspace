import {memo, useCallback, useRef} from 'react';
import {styled, useTheme} from '@true/core';
import {Icons} from '@true/asset';
import {UIButton, UIText} from '@true/ui';
import {BG_TEMPLATE} from '@inside/components/PostThumbnail/type';
import {useStyledUpdate} from '@inside/screens/CreateStyledUpdateScreen/provider';
import Animated, {SharedValue, useAnimatedStyle} from 'react-native-reanimated';
import FastImage from 'react-native-fast-image';
import {getTemplateImage} from '@inside/services/BgTemplateService';
import {BottomSheetStyledUpdate} from '@inside/screens/CreateStyledUpdateScreen/BottomSheetStyledUpdate';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {Dimensions, TouchableOpacity} from 'react-native';

const {width: DWidth} = Dimensions.get('screen');

const BgItem = memo(
  ({
    item,
    image,
    isBottomSheet,
  }: {
    item: string;
    isBottomSheet?: boolean;
    image: {
      type: SharedValue<string>;
      background: SharedValue<string>;
    };
  }) => {
    const theme = useTheme();

    const animatedStyle = useAnimatedStyle(
      () => ({
        borderColor:
          image.background.value === item
            ? theme.primaryColor
            : isBottomSheet
            ? theme.white
            : 'transparent',
      }),
      [item, isBottomSheet],
    );

    const onPress = useCallback(() => {
      image.type.value = 'template';
      image.background.value = item;
    }, [item, image]);

    return (
      <TouchableOpacity onPress={onPress}>
        <ItemPress style={animatedStyle} isBottomSheet={isBottomSheet}>
          <SFastImage
            source={getTemplateImage(item as BG_TEMPLATE)}
            resizeMode={'contain'}
            isBottomSheet={isBottomSheet}
          />
        </ItemPress>
      </TouchableOpacity>
    );
  },
);

interface Props {}

const templates = [
  BG_TEMPLATE.bg_1,
  BG_TEMPLATE.bg_2,
  BG_TEMPLATE.bg_3,
  BG_TEMPLATE.bg_4,
  BG_TEMPLATE.bg_5,
  BG_TEMPLATE.bg_6,
  BG_TEMPLATE.bg_7,
  BG_TEMPLATE.bg_8,
  BG_TEMPLATE.bg_9,
  BG_TEMPLATE.bg_10,
  BG_TEMPLATE.bg_11,
  BG_TEMPLATE.bg_12,
  BG_TEMPLATE.bg_13,
  BG_TEMPLATE.bg_14,
  BG_TEMPLATE.bg_15,
];

export const BackgroundPicker = memo(({}: Props) => {
  const {image, selectedOpacity} = useStyledUpdate();
  const bottomSheetRef = useRef<BottomSheetModal | null>(null);
  const _bottomSheetRef = useRef<BottomSheetModal | null>(null);

  const renderItem = useCallback(
    (item: string, index: number) => {
      return <BgItem key={index} item={item} image={image} />;
    },
    [image],
  );

  const renderBottomSheetItem = useCallback(
    (item: string, index: number) => {
      return <BgItem isBottomSheet key={index} item={item} image={image} />;
    },
    [image],
  );

  return (
    <SWrapper>
      <STitle>Background template</STitle>
      <SContent>
        <SScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          {templates.map((item, index) => renderItem(item, index))}
        </SScrollView>
        <SButton
          source={Icons.Outlined.PHOTO}
          onPress={() => bottomSheetRef?.current?.present()}
        />
        <SButton
          source={Icons.Outlined.ARROW_UP_TRAY}
          onPress={() => _bottomSheetRef?.current?.present()}
        />
      </SContent>
      <BottomSheetStyledUpdate
        name={'background'}
        titleHeader={'Choose background'}
        ref={_bottomSheetRef}
        snapPoints={['50%', '100%']}
      />
      <BottomSheetStyledUpdate
        name={'template'}
        titleHeader={'Choose template'}
        ref={bottomSheetRef}
        items={templates}
        renderItem={renderBottomSheetItem}
        snapPoints={['50%']}
      />
    </SWrapper>
  );
});

const SWrapper = styled.View`
  padding: 12px 16px;
  background-color: ${p => p.theme.backgroundColor};
`;

const STitle = styled(UIText.BodyMedium400)`
  color: ${p => p.theme.neutral1}}
`;

const SContent = styled.View`
  height: 56px;
  width: 100%;
  flex-direction: row;
  align-items: center;
`;

const SScrollView = styled.ScrollView`
  flex: 1;
`;

const ItemPress = styled(Animated.View)<{isBottomSheet?: boolean}>`
  border-width: 1px;
  background-color: ${p => p.theme.neutral7};
  width: ${p => (p.isBottomSheet ? (DWidth - 16 * 2 - 8 * 4) / 5 : 31)}px;
  height: ${p => (p.isBottomSheet ? (DWidth - 16 * 2 - 8 * 4) / 5 : 31)}px;
  align-items: center;
  justify-content: center;
  border-radius: ${p => (p.isBottomSheet ? 12 : 100)}px;
  margin-right: ${p => (p.isBottomSheet ? 8 : 2)}px;
  margin-bottom: ${p => (p.isBottomSheet ? 4 : 0)}px;
`;

const SButton = styled(UIButton).attrs(p => ({
  imageSize: 20,
  imageStyle: {
    tintColor: p.theme.neutral1,
  },
}))`
  border-radius: 100px;
  width: 31px;
  height: 31px;
  border: 1px solid ${p => p.theme.neutral6};
  align-items: center;
  justify-content: center;
  background-color: ${p => p.theme.neutral8};
  margin-left: 8px;
`;

const SFastImage = styled.Image<{isBottomSheet?: boolean}>`
  width: 80%;
  height: 80%;
`;

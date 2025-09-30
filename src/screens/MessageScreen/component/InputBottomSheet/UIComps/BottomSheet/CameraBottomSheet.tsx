import React, {memo, useCallback, useState} from 'react';
import {AnimatedBottomSpace, CameraRollPicker, UIButton} from '@true/ui';
import {useInputBottomSheet} from '../../provider';
import {BottomSheetFooter, useBottomSheet} from '@gorhom/bottom-sheet';
import {
  Colors,
  FileType,
  Fonts,
  interactManager,
  styled,
  useAsyncFn,
  useAutoToastError,
} from '@true/core';
import Animated, {interpolate, useAnimatedStyle} from 'react-native-reanimated';
import {View} from 'react-native';
import {IC_CLOSE} from '@/assets';
import { MessageListRef } from "@/screens/MessageScreen/component/List/MessageList";

export interface CameraBottomSheetProps {
  onImageUpload: (images: FileType[]) => Promise<void>;
}

export const CameraBottomSheet = memo(
  ({onImageUpload}: CameraBottomSheetProps) => {
    const {
      cameraRollRef,
      animatedBottomFooter,
      bottomSheetRef,
      bottomSheetAnimate,
    } = useInputBottomSheet();

    const [selectedImages, setSelectedImages] = useState<FileType[]>([]);

    const [{loading, error}, _upLoad] = useAsyncFn(onImageUpload);

    const onUpload = useCallback(() => {
      _upLoad(selectedImages).then();
      setSelectedImages([]);
      cameraRollRef.current?.clearImages();
      interactManager(() => {
        MessageListRef.current?.scrollToOffset({offset: 0, animated: true});
      }, 300);
      if (bottomSheetAnimate.value != -1) {
        cameraRollRef?.current?.scrollRef?.scrollToOffset({
          offset: 0,
          animated: false,
        });
        interactManager(() => {
          bottomSheetRef.current?.collapse();
        }, 100);
      }
    }, [
      selectedImages,
      _upLoad,
      bottomSheetRef.current,
      bottomSheetAnimate,
      cameraRollRef.current,
    ]);

    useAutoToastError(error);

    return (
      <View style={{flex: 1}}>
        <HeaderBottomSheet title={'Camera'} />
        <CameraRollPicker
          ref={cameraRollRef}
          isBottomSheet={true}
          onSelectImages={setSelectedImages}
          selected={selectedImages}
          multiple={true}
          maxFiles={3}
        />
        {selectedImages.length ? (
          <BottomSheetFooter animatedFooterPosition={animatedBottomFooter}>
            <SBottomFooterView>
              <SUIButton
                loading={loading}
                title={'Send (' + selectedImages.length + ')'}
                onPress={onUpload}
                hideContentWhileLoading={true}
                loadingColor={Colors.white}
              />
              <AnimatedBottomSpace />
              <View style={{height: 16}} />
            </SBottomFooterView>
          </BottomSheetFooter>
        ) : null}
      </View>
    );
  },
);

export const SBottomFooterView = styled(Animated.View)`
  align-items: center;
  height: 0;
  justify-content: flex-end;
`;

const SUIButton = styled(UIButton).attrs(p => ({
  textStyle: {
    color: Colors.white,
    fontSize: 16,
    lineHeight: 22,
    fontFamily: Fonts.Medium,
  },
}))`
  background-color: ${p => p.theme.primaryColor};
  padding: 12px 16px;
  border-radius: 8px;
  width: 70%;
  align-items: center;
  justify-content: center;
  height: 48px;
`;

const SHeader = styled(Animated.View)`
  justify-content: space-between;
  padding: 0 16px;
  align-items: center;
  flex-direction: row;
`;

const SClose = styled(UIButton).attrs(p => ({
  imageStyle: {
    tintColor: p.theme.neutral2,
  },
}))``;
const SHeaderTitle = styled.Text`
  color: ${p => p.theme.neutral1};
  font-family: ${Fonts.Medium};
  line-height: 22px;
  font-size: 18px;
`;

export const HeaderBottomSheet = memo(({title}: {title: string}) => {
  const {animatedIndex, collapse} = useBottomSheet();
  const {cameraRollRef} = useInputBottomSheet();

  const headerStyle = useAnimatedStyle(() => {
    return {
      height: interpolate(animatedIndex.value, [-1, 0, 1], [0, 0, 50]),
      opacity: interpolate(animatedIndex.value, [-1, 0, 1], [0, 0, 1]),
    };
  }, []);

  return (
    <SHeader style={headerStyle}>
      <SHeaderTitle>{title}</SHeaderTitle>
      <SClose
        source={IC_CLOSE}
        onPress={() => {
          cameraRollRef.current?.scrollRef?.scrollToOffset({
            offset: 0,
            animated: false,
          });
          interactManager(() => {
            collapse();
          }, 100);
        }}
      />
    </SHeader>
  );
});

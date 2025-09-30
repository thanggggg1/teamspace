import {
  FileType,
  interactManager,
  memoForwardRef,
  useAnimatedKeyboard,
  useTheme,
} from '@true/core';
import {AnimatedKeyboardAvoidingViewRef} from '@true/ui';
import {useInputBottomSheet} from './provider';
import {BottomSheetContent} from './BottomSheetContent';
import {StickerBox} from './UIComps/StickerBox';
import {useAnimatedSafeAreaInsets} from 'react-native-safe-area-context';
import {SharedValue, useDerivedValue} from 'react-native-reanimated';
import React, {
  memo,
  RefObject,
  useCallback,
  useEffect,
  useImperativeHandle,
} from 'react';
import {BackHandler, Keyboard, StyleSheet} from 'react-native';
import BottomSheet, {BottomSheetFooterProps} from '@gorhom/bottom-sheet';
import {
  CameraBottomSheet,
  MoreOptionBottomSheet,
  MoreOptionBottomSheetItemType,
} from './UIComps/BottomSheet';
import {useDeepCompareEffect} from 'react-use';
import {useFocusEffect} from '@react-navigation/native';

export interface InputBottomSheetProps {
  onUpload: (files: FileType[]) => Promise<void>;
  onSendSticker: (url: string) => Promise<void>;
  moreOptionItems?: MoreOptionBottomSheetItemType[];
}
export interface InputBottomSheet {
  onCloseBottomSheet: () => void;
  onKeepKeyboardAvoidingView: () => void;
  onFocus: () => void;
  onShowBottom: (index: number) => () => void;
  currentIndex: SharedValue<number>;
  keyboardRef: RefObject<AnimatedKeyboardAvoidingViewRef>;
}

export * from './provider';

export const InputBottomSheet = memoForwardRef<
  InputBottomSheetProps,
  InputBottomSheet
>((props, ref) => {
  const {onSendSticker, onUpload, moreOptionItems} = props;

  const {
    bottomSheetRef,
    bottomSheetAnimate,
    onCloseBottomSheet,
    onKeepKeyboardAvoidingView,
    onShowBottom,
    onFocus,
    currentIndex,
    keyboardRef,
    animatedBottomFooter,
    cameraRollRef,
  } = useInputBottomSheet();

  const {aTop} = useAnimatedSafeAreaInsets();
  const {extendedKeyboardHeight} = useAnimatedKeyboard();

  const animatedSnapPoints = useDerivedValue(
    () => [extendedKeyboardHeight.value || 1, '100%'],
    [],
  );

  const backHandler = useCallback(() => {
    const _index = bottomSheetRef.current?.animatedCurrentIndex.value;
    if (_index == 1) {
      cameraRollRef?.current?.scrollRef?.scrollToOffset({
        offset: 0,
        animated: false,
      });
      interactManager(() => bottomSheetRef.current?.collapse(), 100);
    }
    if (_index == 0) onCloseBottomSheet();
    if (_index == -1) return false;
    bottomSheetRef.current?.collapse();
    return true;
  }, []);

  useFocusEffect(() => {
    interactManager(() => {
      BackHandler.addEventListener('hardwareBackPress', backHandler);
    }, 50);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', backHandler);
    };
  });

  useImperativeHandle(ref, () => ({
    onCloseBottomSheet,
    onKeepKeyboardAvoidingView,
    onShowBottom,
    onFocus,
    currentIndex,
    keyboardRef,
  }));

  const _onStickerSend = useCallback(
    async (url: string) => {
      onSendSticker(url).then();
      if (bottomSheetAnimate.value != -1) bottomSheetRef.current?.collapse();
    },
    [onSendSticker, bottomSheetRef.current, bottomSheetAnimate],
  );

  const theme = useTheme();

  return (
    <BottomSheet
      style={
        [
          styles.bottomSheet,
          {
            backgroundColor: theme.backgroundColor,
          },
        ] as any
      }
      ref={bottomSheetRef}
      enablePanDownToClose={false}
      onAnimate={(from, to) => {
        bottomSheetAnimate.value = to;
        if (from == 1 && (to == 0 || to == -1)) {
          Keyboard.dismiss();
        }
      }}
      handleStyle={{
        backgroundColor: theme.backgroundColor,
        borderTopLeftRadius: 14,
        borderTopRightRadius: 14,
      }}
      handleIndicatorStyle={{
        backgroundColor: theme.neutral2,
      }}
      index={-1}
      topInset={aTop}
      snapPoints={animatedSnapPoints}
      /* -- add these lines to solve PagerView cannot scroll in BottomSheet -- */
      activeOffsetY={[-1, 1]}
      failOffsetX={[-5, 5]}
      footerComponent={FootComp}>
      <BottomSheetContent
        contents={[
          <CameraBottomSheet onImageUpload={onUpload} />,
          <StickerBox
            onStickerSend={_onStickerSend}
            animatedBottomFooter={animatedBottomFooter}
          />,
          <MoreOptionBottomSheet
            onFileUpload={onUpload}
            listItem={moreOptionItems}
          />,
        ]}
      />
    </BottomSheet>
  );
});

const FootComp = memo(({animatedFooterPosition}: BottomSheetFooterProps) => {
  const {setAnimatedBottomFooter} = useInputBottomSheet();

  useDeepCompareEffect(() => {
    setAnimatedBottomFooter(animatedFooterPosition);
  }, [animatedFooterPosition]);

  return null;
});

const styles = StyleSheet.create({
  bottomSheet: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 10,
    borderRadius: 14,
  },
});

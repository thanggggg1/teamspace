import constate from 'constate';
import {RefObject, useCallback, useMemo, useRef, useState} from 'react';
import BottomSheet from '@gorhom/bottom-sheet';
import {AnimatedKeyboardAvoidingViewRef, CameraRollPickerRef} from '@true/ui';
import {FileRef} from './UIComps/BottomSheet';
import {useSharedValue} from 'react-native-reanimated';
import {Keyboard, Platform} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {interactManager} from '@true/core';
import {TextInputRef} from '@/screens/MessageScreen/component/Input';

const provider = (props: {
  keyboardRef: RefObject<AnimatedKeyboardAvoidingViewRef>;
}) => {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const keyboardRef =
    props.keyboardRef || useRef<AnimatedKeyboardAvoidingViewRef>(null);
  const cameraRollRef = useRef<CameraRollPickerRef>(null);
  const fileRef = useRef<FileRef | null>(null);
  const currentIndex = useSharedValue(-2);

  const _animatedBottomFooterValue = useSharedValue(0);
  const [animatedBottomFooter, setAnimatedBottomFooter] = useState(
    _animatedBottomFooterValue,
  );

  const bottomSheetAnimate = useSharedValue(-1);

  const onCloseBottomSheet: () => void = useCallback(() => {
    currentIndex.value = -2;
    keyboardRef.current?.enableCollapse();
    keyboardRef.current?.collapse();
    bottomSheetRef.current?.close();
    Keyboard.dismiss();
  }, [keyboardRef, bottomSheetRef]);

  const onKeepKeyboardAvoidingView: () => void = useCallback(() => {
    if (currentIndex.value == -1) {
      keyboardRef.current?.disableCollapse();
      // keyboardRef.current?.expand();
      Keyboard.dismiss();
    }
  }, [keyboardRef.current, currentIndex.value]);

  const onShowBottom: (index: number) => () => void = useCallback(
    (index: number) => () => {
      if (keyboardRef?.current) {
        /* if bottom sheet is shown. then close it and open keyboard */
        if (currentIndex.value == index) {
          /* clear files when press x icon */
          if (currentIndex.value == 2) {
            return fileRef.current?.onClearAllFiles();
          }
          return;
        }

        currentIndex.value = index;
        keyboardRef.current.disableCollapse();
        keyboardRef.current.expand();
        Keyboard.dismiss();
        bottomSheetRef.current?.snapToIndex(0, {
          duration: Platform.OS == 'ios' ? 250 : 150,
        });
      }
    },
    [keyboardRef, bottomSheetRef, currentIndex, fileRef],
  );

  const onFocus = useCallback(() => {
    currentIndex.value = -1;
    if (Platform.OS !== 'ios') keyboardRef.current?.enableCollapse();
    bottomSheetRef.current?.close();
    if (Platform.OS === 'ios')
      interactManager(() => {
        keyboardRef.current?.disableCollapse();
      }, 100);
  }, [currentIndex.value, keyboardRef.current, bottomSheetRef.current]);

  useFocusEffect(() => {
    if (currentIndex.value == -1) {
      if (Platform.OS !== 'ios') currentIndex.value = -2;
      if (Platform.OS === 'ios') TextInputRef.current?.focus();
    }
  });

  return useMemo(
    () => ({
      bottomSheetRef,
      keyboardRef,
      cameraRollRef,
      currentIndex,
      onCloseBottomSheet,
      animatedBottomFooter,
      fileRef,
      bottomSheetAnimate,
      setAnimatedBottomFooter,
      onKeepKeyboardAvoidingView,
      onShowBottom,
      onFocus,
    }),
    [
      bottomSheetRef,
      keyboardRef,
      cameraRollRef,
      currentIndex,
      onCloseBottomSheet,
      animatedBottomFooter,
      fileRef,
      bottomSheetAnimate,
      setAnimatedBottomFooter,
      onKeepKeyboardAvoidingView,
      onShowBottom,
      onFocus,
    ],
  );
};
export const [InputBottomSheetProvider, useInputBottomSheet] = constate(
  provider,
  value => value,
);

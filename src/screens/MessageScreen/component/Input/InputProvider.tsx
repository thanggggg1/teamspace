import React, {createRef, memo, PropsWithChildren} from 'react';
import {
  AnimatedKeyboardAvoidingView,
  AnimatedKeyboardAvoidingViewRef,
} from '@true/ui';
import {useDerivedValue} from 'react-native-reanimated';
import {TextInput} from 'react-native';
import {useAnimatedSafeAreaInsets} from 'react-native-safe-area-context';

export const TextInputRef = createRef<TextInput>();
export const KeyboardRef = createRef<AnimatedKeyboardAvoidingViewRef>();

export const InputKeyboardAvoidingView = memo((props: PropsWithChildren) => {
  const {aBottom} = useAnimatedSafeAreaInsets();
  const keyboardOffset = useDerivedValue(() => -aBottom.value, []);

  return (
    <AnimatedKeyboardAvoidingView
      ref={KeyboardRef}
      behavior={'position'}
      style={{overflow: 'hidden', flex: 1}}
      isAnimated={false}
      keyboardVerticalOffset={keyboardOffset}>
      {props.children}
    </AnimatedKeyboardAvoidingView>
  );
});

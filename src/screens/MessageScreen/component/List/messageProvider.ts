import constate from 'constate';
import {useMemo, useRef} from 'react';
import {GestureType} from 'react-native-gesture-handler';
import {useFocusEffect} from '@react-navigation/native';
import {useSharedValue} from 'react-native-reanimated';

const provider = () => {
  const avatarTapRef = useRef<GestureType | undefined>(undefined);
  const reactionTapRef = useRef<GestureType | undefined>(undefined);
  const pollTapRef = useRef<GestureType | undefined>(undefined);
  const isImageTaping = useSharedValue<0 | 1>(0);

  return useMemo(
    () => ({
      avatarTapRef,
      reactionTapRef,
      pollTapRef,
      isImageTaping,
    }),
    [avatarTapRef, reactionTapRef, pollTapRef, isImageTaping],
  );
};

export const [MessageContentProvider, useMessageContent] = constate(
  provider,
  val => val,
);

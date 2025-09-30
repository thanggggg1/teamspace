import {useCallback, useEffect} from 'react';
import {MSEmit, useSocketState} from '@/components/Socket';
import {
  runOnJS,
  useAnimatedReaction,
  useSharedValue,
} from 'react-native-reanimated';
import {useKeyboardHandler} from 'react-native-keyboard-controller';
import {AppState} from 'react-native';

export const useTypingHandler = (channelId: string) => {
  const {state: socketState} = useSocketState();

  const setTyping = useCallback((typing: 0 | 1) => {
    if (typing) return MSEmit.imtyping({channel_id: channelId, topic_id: 0});
    MSEmit.imtyping(0);
  }, []);

  const typing = useSharedValue<0 | 1>(0);

  useAnimatedReaction(
    () => typing.value,
    typing => {
      runOnJS(setTyping)(typing);
    },
    [],
  );

  useKeyboardHandler(
    {
      onStart: e => {
        'worklet';
        if (e.progress == 0) {
          typing.value = 0;
        }
      },
    },
    [],
  );

  useEffect(() => {
    if (socketState !== 'AUTHENTICATED') return;

    const a = AppState.addEventListener('change', state => {
      if (state !== 'active') return (typing.value = 0);
    });

    return () => {
      typing.value = 0;
      a.remove();
    };
  }, [socketState]);

  return typing;
};

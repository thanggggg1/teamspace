import {memo, useCallback} from 'react';
import {
  AnimatedBottomSpace,
  DynamicHeader,
  MyKeyboardAvoidingView,
  ScreenWrapper,
  UIButton,
} from '@true/ui';
import Animated, {
  runOnUI,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {UIUserPicker} from '@/components/UIUserPicker';
import {
  goBack,
  interactManager,
  styled,
  ToastService,
  useAsyncFn,
  useNavigationParams,
} from '@true/core';
import {Alert, Keyboard, LayoutChangeEvent, TextInput} from 'react-native';
import {IC_SEND} from '@/assets';
import {useAnimatedSafeAreaInsets} from 'react-native-safe-area-context';
import {requestCreateDirectMessage} from '@/store/channels/functions';
import {navigateMessageScreen} from '@/utils/navigation';
import LoadingModal from '@/components/LoadingModal';
import {requestForwardMessage} from '@/screens/MessageScreen/screens/ForwardScreen/ForwardModalChannel';
import {getMessages} from '@/store/messages';

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

export interface CreateGroupChatScreenProps {
  forwardMessageId?: string;
}

export const CreateGroupChatScreen = memo(() => {
  const {forwardMessageId} = useNavigationParams<CreateGroupChatScreenProps>();

  const params = useSharedValue({
    members: [],
    message: '',
  });
  const heightBottom = useSharedValue(0);
  const {aBottom} = useAnimatedSafeAreaInsets();

  const onChangeValue = useCallback(
    (key: string, value: any) => {
      runOnUI((_key: string, _value) => {
        'worklet';

        params.value = {
          ...params.value,
          [_key]: _value,
        };
      })(key, value);
    },
    [params],
  );

  const animatedBottomStyle = useAnimatedStyle(() => {
    const translateY =
      params.value.members.length > 0
        ? withTiming(0)
        : withTiming(heightBottom.value + aBottom.value);
    return {
      transform: [{translateY}],
      maxHeight:
        params.value.members.length > 0 ? withTiming(200) : withTiming(0),
    };
  });

  const onLayout = useCallback(
    ({
      nativeEvent: {
        layout: {height},
      },
    }: LayoutChangeEvent): void => {
      heightBottom.value = height;
    },
    [heightBottom],
  );

  const onChangeText = useCallback(
    (text: string) => {
      params.value.message = text;
    },
    [params],
  );

  const [{loading: sending}, requestCreateConversation] =
    useAsyncFn(async () => {
      const text = params.value.message;
      if (params.value.members.length < 2)
        return ToastService.simpleShow(
          'Group channel must has at least 3 members',
        );
      if (!text) {
        return ToastService.simpleShow('Please enter conversation message');
      }
      Keyboard.dismiss();

      const channel = await requestCreateDirectMessage({
        users: params.value.members.join(','),
        content: text,
      });

      if (forwardMessageId && channel?.id)
        await requestForwardMessage(forwardMessageId, channel.id);

      // goBack();
      interactManager(() => {
        navigateMessageScreen({
          channelId: channel?.id || '0',
        });
      }, 300);
    }, [params, forwardMessageId]);

  return (
    <ScreenWrapper>
      <LoadingModal isVisible={sending} />
      <DynamicHeader title={'Create group'} hideSeparator={true} />
      <MyKeyboardAvoidingView>
        <UIUserPicker
          type={'user'}
          keyName={'members'}
          multiple={true}
          title={'label'}
          isNotIncludeMe={true}
          noBottomSpace={true}
          onChangeValue={onChangeValue}
          value={params.value.members}
        />
        <Animated.View style={animatedBottomStyle} onLayout={onLayout}>
          <SBottomTextInput>
            <STextInputWrapper>
              <STextInput
                placeholder={
                  forwardMessageId ? 'Forward message...' : 'Enter message...'
                }
                multiline={true}
                onChangeText={onChangeText}
              />
            </STextInputWrapper>
            <SSendBtn onPress={requestCreateConversation} />
          </SBottomTextInput>
          <AnimatedBottomSpace />
        </Animated.View>
      </MyKeyboardAvoidingView>
    </ScreenWrapper>
  );
});

const SSendBtn = styled(UIButton).attrs(p => ({
  source: IC_SEND,
  imageSize: 28,
  imageStyle: {
    tintColor: p.theme.primaryColor,
  },
}))``;

const SActivityIndicator = styled.ActivityIndicator.attrs(p => ({
  color: p.theme.primaryColor,
  size: 24,
}))`
  padding-right: 16px;
  padding-left: 4px;
`;

const SBottomTextInput = styled(Animated.View)`
  flex-direction: row;
  width: 100%;
  border-top-width: 1px;
  border-color: ${p => p.theme.neutral5};
  align-items: center;
  padding: 12px 16px;
`;

const STextInputWrapper = styled.View`
  min-height: 40px;
  border-radius: 20px;
  background-color: ${p => p.theme.neutral8};
  margin-right: 12px;
  flex-direction: row;
  align-items: center;
  flex: 1;
  padding: 0 8px;
`;

const STextInput = styled(AnimatedTextInput).attrs(props => ({
  placeholderTextColor: props.theme.neutral3,
}))`
  flex: 1;
  padding: 0 8px;
  font-size: 16px;
  line-height: 22px;
  color: ${p => p.theme.neutral1};
  max-height: ${22 * 4 + 20}px;
  align-self: center;
`;

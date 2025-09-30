import React, {memo, useCallback, useRef, useState} from 'react';
import {
  Fonts,
  IC_SEND_COMMENT,
  interactManager,
  styled,
  useAsyncFn,
  useAutoToastError,
  useTheme,
} from '@true/core';
import {
  AnimatedBottomSpace,
  ButtonProps,
  TagUserView,
  UIButton,
} from '@true/ui';
import {Platform, TextInput, View, ViewProps} from 'react-native';
import Animated, {
  interpolate,
  interpolateColor,
  runOnUI,
  SharedValue,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import {TextInputRef} from './InputProvider';
import {IC_PHOTO_FILL} from '@/assets';
import {MessageListRef} from '../List/MessageList';
import {useReplyStore} from './replyStore';
import {ReplyView} from '@/screens/MessageScreen/component/Input/ReplView';
import {useChannels} from '@/store/channels';
import {
  MessageInputBottomSheetRef,
  ReplyingRef,
} from '@/screens/MessageScreen/ref';
import {useMessageProvider} from '@/screens/MessageScreen/provider';
import {useInputBottomSheet} from '@/screens/MessageScreen/component';
import {BotCommandsView} from '@/screens/MessageScreen/component/Input/BotCommandsView';
import {useTypingHandler} from '@/screens/MessageScreen/component/Input/hooks';
import {useAppProvider} from '@/contexts/AppContext';

export interface InputBarProps extends ViewProps {
  onSend: (content: string, replyId?: string) => Promise<any>;
  channelId: string;
}

export const InputBar = memo(function InputBar(props: InputBarProps) {
  const {replyId} = useReplyStore();
  const textRef = TextInputRef;

  const replyRef = ReplyingRef;

  const {onSend, channelId} = props;

  const channel = useChannels(channelId);

  const {currentIndex, onShowBottom} = useInputBottomSheet();

  const {topInset} = useMessageProvider();

  const [taggedUsers, setTaggedUsers] = useState<string[]>([]);
  const tagUserViewRef = useRef<TagUserView>(null);

  const extended = useSharedValue(1);

  const [{loading, error}, onRequest] = useAsyncFn(onSend, [onSend]);

  const [content, setContent] = useState('');
  const typing = useTypingHandler(channelId);

  const onUIChangeText = useCallback((text: string) => {
    'worklet';
    extended.value = 0;
    if (text.length === 0) return (typing.value = 0);
    typing.value = 1;
  }, []);

  const onChangeText = useCallback((text: string) => {
    setContent(text);
    runOnUI(onUIChangeText)(text);
  }, []);

  const onSendPress = useCallback(
    (isLike?: boolean) => {
      if (isLike) {
        onRequest('(Y)', replyId).then();
        replyRef.current?.clear();
        interactManager(() => {
          MessageListRef.current?.scrollToOffset({offset: 0, animated: true});
        }, 300);
        return;
      }

      if (!content.trim()) return;
      /**
       * convert {{@username}} to @username
       */
      let newContent = content;
      for (let taggedUsername of taggedUsers) {
        newContent = newContent.replace(
          '@' + taggedUsername,
          `{{@${taggedUsername}}}`,
        );
      }
      onRequest(newContent, replyId).then();
      setContent('');
      typing.value = 0;
      replyRef.current?.clear();
      interactManager(() => {
        MessageListRef.current?.scrollToOffset({offset: 0, animated: true});
      }, 300);
    },
    [
      content,
      taggedUsers,
      onSend,
      MessageListRef.current,
      replyId,
      replyRef.current,
    ],
  );

  const onFocus = useCallback(() => {
    extended.value = 0;
    MessageInputBottomSheetRef.current?.onFocus();
  }, [MessageInputBottomSheetRef.current]);

  useAutoToastError(error);

  return (
    <SContainer {...(props as any)}>
      <ReplyView ref={replyRef} />
      <TagUserView
        ref={tagUserViewRef}
        userList={(channel?.followers || []) as unknown as string[]}
        content={content}
        setContent={setContent}
        setTaggedUsers={setTaggedUsers}
        taggedUsers={taggedUsers}
        topInset={topInset}
      />
      <BotCommandsView
        content={content}
        channelId={channelId}
        topInset={topInset}
      />
      <SRowView>
        <ActionWrapper extended={extended}>
          <SUIButton
            isRotate={true}
            index={2}
            source={require('./assets/plus.png')}
            currentIndex={currentIndex}
            onPress={onShowBottom?.(2)}
          />

          <SUIButton
            source={IC_PHOTO_FILL}
            onPress={onShowBottom?.(0)}
            currentIndex={currentIndex}
            index={0}
          />

          {/*<SUIButton source={IC_RECORD} />*/}
        </ActionWrapper>
        <SInputWrapper>
          <STextInput
            value={content}
            multiline={true}
            onChangeText={onChangeText}
            onSelectionChange={tagUserViewRef.current?.onSelectionChange}
            onEndEditing={() => {
              extended.value = 1;
            }}
            ref={textRef as any}
            onFocus={onFocus}
            placeholder={'Message'}
            autoCorrect={false}
          />
          <SGifButton
            source={require('./assets/smiley.png')}
            onPress={onShowBottom?.(1)}
            currentIndex={currentIndex}
            index={1}
          />
        </SInputWrapper>
        <SendButton content={content} onPress={onSendPress} />
      </SRowView>
      <SAnimatedBottomSpace />
    </SContainer>
  );
});

const ActionWrapper = memo(
  ({extended, children}: {extended: SharedValue<number>; children?: any}) => {
    const style = useAnimatedStyle(() => {
      return {
        width: extended.value === 0 ? 30 : 75,
      };
    }, []);

    const actionsStyle = useAnimatedStyle(() => {
      return {
        opacity: extended.value === 0 ? 0 : 1,
      };
    }, []);

    const arrowStyle = useAnimatedStyle(() => {
      return {
        opacity: extended.value !== 0 ? 0 : 1,
      };
    }, []);

    const animatedProps = useAnimatedProps(
      () => ({
        pointerEvents: extended.value === 0 ? 'none' : 'auto',
      }),
      [],
    ) as any;

    const animatedArrowProps = useAnimatedProps(
      () => ({
        pointerEvents: extended.value !== 0 ? 'none' : 'auto',
      }),
      [],
    ) as any;

    return (
      <Animated.View style={style}>
        <SActionWrapper animatedProps={animatedArrowProps} style={arrowStyle}>
          <SUIButton
            source={require('./assets/ic_right_small.png')}
            onPress={() => {
              extended.value = 1;
            }}
          />
        </SActionWrapper>
        <SActionWrapper animatedProps={animatedProps} style={actionsStyle}>
          {children}
        </SActionWrapper>
      </Animated.View>
    );
  },
);

const SendButton = memo(
  ({
    content,
    onPress,
  }: {
    content: string;
    onPress: (isLike?: boolean) => void;
  }) => {
    const sendStyle = useAnimatedStyle(
      () => ({
        opacity: content ? 1 : 0,
      }),
      [content],
    );

    const sendProps = useAnimatedStyle(
      () =>
        ({
          pointerEvents: content ? 'auto' : 'none',
        } as any),
      [content],
    );

    const likeStyle = useAnimatedStyle(
      () => ({
        opacity: content ? 0 : 1,
      }),
      [content],
    );

    const likeProps = useAnimatedStyle(
      () =>
        ({
          pointerEvents: content ? 'none' : 'auto',
        } as any),
      [content],
    );

    return (
      <View style={{width: 32}}>
        <SSendWrapper style={sendStyle} animatedProps={sendProps}>
          <SUISendBtn source={IC_SEND_COMMENT} onPress={() => onPress()} />
        </SSendWrapper>
        <SSendWrapper style={likeStyle} animatedProps={likeProps}>
          <SUISendBtn
            source={require('./assets/like.png')}
            onPress={() => onPress(true)}
          />
        </SSendWrapper>
      </View>
    );
  },
);

const SActionWrapper = styled(Animated.View)`
  flex-direction: row;
  position: absolute;
  height: 0;
  align-items: center;
`;

const SSendWrapper = styled(Animated.View)`
  position: absolute;
  height: 0;
  justify-content: center;
`;

const SContainer = styled.View`
  border-top-width: 1px;
  border-color: ${p => p.theme.neutral5};
  //padding: 0 12px;
`;

const SInputWrapper = styled.View`
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
  border-radius: 22px;
  border: 1px solid ${p => p.theme.neutral5};
  overflow: hidden;
  flex: 1;
  background-color: ${p => p.theme.neutral8};
  margin: 8px 8px 8px 0;
`;

const SRowView = styled.View`
  flex-direction: row;
  align-items: flex-end;
  padding: 0 12px;
`;

const ATextInput = Animated.createAnimatedComponent(TextInput);

const TEXT_INPUT_VERTICAL_PADDING = Platform.OS === 'android' ? 8 : 12;
const BUTTON_BOTTOM = 30;
const GIF_BOTTOM = 10;

const STextInput = styled(ATextInput).attrs(p => ({
  placeholderTextColor: p.theme.neutral3,
}))`
  font-family: ${Fonts.Regular};
  font-size: 16px;
  color: ${p => p.theme.neutral1};
  flex: 1;
  padding: ${TEXT_INPUT_VERTICAL_PADDING}px 12px;
  max-height: 110px;
  margin: 0;
`;

const SAnimatedBottomSpace = styled(AnimatedBottomSpace)``;

const ActiveButton = memo(
  ({
    currentIndex,
    index,
    isRotate,
    ...rest
  }: {
    currentIndex?: SharedValue<number>;
    index?: number;
    isRotate?: boolean;
  } & ButtonProps) => {
    const theme = useTheme();

    // const {animatedKeyboardIndex} = useKeyboardAvoidingView();

    const active = useSharedValue(0);

    const animatedStyle = useAnimatedStyle(() => {
      active.value =
        currentIndex && index !== undefined && currentIndex?.value == index
          ? 1
          : 0;

      return {
        tintColor: interpolateColor(
          active.value,
          [0, 1],
          [theme.neutral2, theme.primaryColor],
        ),
        transform: isRotate
          ? [
              {
                rotate: interpolate(active.value, [0, 1], [0, 45]) + 'deg',
              },
            ]
          : undefined,
      };
    }, [theme, index, isRotate]);

    return (
      <UIButton
        {...rest}
        imageStyle={animatedStyle}
        wait={0}
        onPress={e => {
          rest?.onPress?.(e);
          if (currentIndex && index !== undefined) {
            currentIndex.value = index;
          }
        }}
      />
    );
  },
);

const SUIButton = styled(ActiveButton).attrs(p => ({}))`
  align-items: center;
  justify-content: center;
  border-radius: 99px;
  margin-right: 12px;
  height: 24px;
  width: 24px;
  bottom: ${BUTTON_BOTTOM}px;
`;

const SGifButton = styled(ActiveButton).attrs(p => ({}))`
  align-items: center;
  justify-content: center;
  border-radius: 99px;
  margin-right: 8px;
  height: 24px;
  width: 24px;
  bottom: ${GIF_BOTTOM}px;
`;

const SUISendBtn = styled(UIButton).attrs(p => ({
  // wait: 300,
  imageSize: 32,
  imageStyle: {
    tintColor: p.theme.primaryColor,
  },
}))`
  margin-right: -4px;
  align-items: center;
  justify-content: center;
  height: 32px;
  width: 32px;
  bottom: ${BUTTON_BOTTOM}px;
`;

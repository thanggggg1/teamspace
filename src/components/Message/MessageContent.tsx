import React, {memo, useCallback, useMemo, useRef} from 'react';
import {SystemMessage} from './Types/SystemMessage';
import Day from './components/Day';
import {
  EReaction,
  getMe,
  getUser,
  interactManager,
  styled,
  styledValue,
  useMounted,
} from '@true/core';
import {ChatMessagePosition} from '@/global';
import Avatar from './components/Avatar';
import Time from './components/Time';
import RemovedMessage from './Types/RemovedMessage';
import LikeMessage from './Types/LikeMessage';
import BuzzMessage from './Types/BuzzMessage';
import StickerMessage from './Types/StickerMessage';
import {Task} from './Types/Task';
import SingleEmoticonMessage from './Types/SingleEmoticonMessage';
import TextMessage from './Types/TextMessage';
import Blocks from './components/Blocks/Blocks';
import Links from './components/Links/Links';
import LoadStatus from './components/LoadStatus';
import {
  Gesture,
  GestureDetector,
  GestureType,
  TapGestureHandler,
} from 'react-native-gesture-handler';
import {MESSAGE_POPUP_LONG_PRESS_DELAY} from './constants';
import Code from './Types/Code';
import {Request} from './Types/Request';
import ReplyToText from './Types/TextMessage/ReplyToText';
import ReplyContent from './Types/TextMessage/ReplyContent';
import {View} from 'react-native';
import moment, {Moment} from 'moment';
import {IMessage, MessageTypeEnum} from '@/store/messages/types';
import {getMessages, useMessages} from '@/store/messages';
import {Reward} from '@/components/Message/Types/Reward';
import {
  getMessageType,
  reactMessage,
  useMessageType,
} from '@/store/messages/functions';
import Attachments from '@/components/Message/components/Attachments/Attachments';
import fakeMessage from '@/components/Message/mock';
import Formatted from '@/components/Message/Types/Formatted';
import Reactions from '@/components/Message/components/Reactions';
import {MessageInputBottomSheetRef} from '@/screens/MessageScreen/ref';
import {PinnedView} from '@/components/Message/components/PinnedView';
import {openMessageActionScreen} from '@/utils/navigation';
import {ReactionEnum} from '@/utils/enum/MessageEnum';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import {
  setAnimatedReaction,
  setAnimatedReactionLayout,
} from '@/components/Message/components/MyAnimationReaction';
import {TextInputRef} from '@/screens/MessageScreen/component/Input';
import {useReplyStore} from '@/screens/MessageScreen/component/Input/replyStore';
import {trigger} from 'react-native-haptic-feedback';
import {SeeMoreTimeView} from '@/components/Message/components/SeeMoreTimeView';
import {
  MessageContentProvider,
  useMessageContent,
} from '@/screens/MessageScreen/component/List/messageProvider';
import {HoldItem} from 'react-native-hold-menu';
import {reanimatedDelay} from '@/utils/reanimated';

const Container = styled(Animated.View)<{pos: ChatMessagePosition}>`
  flex-direction: row;
  margin-bottom: 2px;
  ${props =>
    props.pos === 'right'
      ? `
    align-items: flex-end;
    justify-content: flex-end;
    margin-right: 0;
    padding-right: 16px;
    `
      : `
    align-items: flex-start;
    justify-content: flex-start;
    margin-left: 0;
    padding-left: 16px;
`};
`;

const Content = styled.View<{pos: ChatMessagePosition}>`
  align-items: ${props => (props.pos === 'left' ? 'flex-start' : 'flex-end')};
  flex: 1;
`;

const StyledWrapper = styled.View<{pos: 'left' | 'right'}>`
  position: relative;
  width: 100%;
  align-items: ${p => (p.pos === 'left' ? 'flex-start' : 'flex-end')};
  margin-bottom: -18px;
`;

const StyledContainer = styled.View<{
  pos: 'left' | 'right';
  noPadding: boolean;
}>`
  margin-right: ${props =>
    props.pos === 'left' ? (props.noPadding ? 15 : 90) : 0}px;
  margin-left: ${props =>
    props.pos === 'left' ? 0 : props.noPadding ? 15 : 90}px;
  overflow: hidden;
`;

interface RepProps {
  position: ChatMessagePosition;
  message?: IMessage;
  messageTime: Moment;
}

const ReplyMessage = memo(({position, message, messageTime}: RepProps) => {
  return (
    <StyledWrapper pos={position} renderToHardwareTextureAndroid>
      <ReplyToText position={position} message={message} />
      <StyledContainer pos={position} noPadding={true}>
        <ReplyContent
          pos={position}
          message={message}
          messageTime={messageTime}
        />
      </StyledContainer>
    </StyledWrapper>
  );
});

interface Props {
  message?: IMessage;
  previousMessage?: IMessage;
  position?: ChatMessagePosition;
  pinnedUser?: string;
  longPressable?: boolean;
  hideInfo?: boolean;
}

const MessageContent = memo((props: Props) => {
  return (
    <MessageContentProvider>
      <_MessageContent {...props} />
    </MessageContentProvider>
  );
});

const _MessageContent = memo(function MessageContent({
  message,
  previousMessage,
  position: positionProps,
  pinnedUser,
  longPressable,
  hideInfo,
}: Props) {
  const messageId = useMemo(() => message?.id, [message?.id]);
  const previousMessageId = useMemo(() => previousMessage?.id, [message?.id]);
  const messageType = useMessageType(message);
  const messageTime = useMemo(() => {
    if (!message?.since) return moment();
    return moment(
      // @ts-ignore
      message?.since * 1000,
    );
    // don't re-calculate
  }, [message?.since]);

  const previousMessageTime = useMemo(() => {
    if (!previousMessage?.since) return {};
    return moment(
      // @ts-ignore
      previousMessage?.since * 1000,
    );
  }, [previousMessage?.since]);

  const isSameDay = useMemo(() => {
    return Math.abs(messageTime.diff(previousMessageTime, 'minute', true)) < 30;
  }, [messageTime, previousMessageTime]);

  const isSameUser = useMemo(() => {
    return previousMessage
      ? previousMessage?.user?.username == message?.user?.username
      : false;
  }, [previousMessage?.user, message?.user]);

  const isSameTopic = useMemo(() => {
    return previousMessage?.topic_id == message?.topic_id;
  }, [previousMessage?.topic_id, message?.topic_id]);

  const shouldSeparateTime = useMemo(() => {
    const previousMessageType = getMessageType({message: previousMessage});

    return (
      previousMessageType === MessageTypeEnum.SYSTEM ||
      Math.abs(messageTime.diff(previousMessageTime, 'minute', true)) > 3
    );
  }, [previousMessage, messageTime]);

  const position = useMemo(() => {
    if (positionProps) {
      return positionProps;
    }
    return message?.position;
  }, [positionProps, message?.position]);

  const isForward = useMemo(() => {
    /* forward a file */
    if ((message?.plaintext || '').indexOf('forwarded a file') > -1)
      return (
        (message?.plaintext || '') +
        ' from ' +
        (message?.data?.original_channel?.name || '')
      );

    /* forward a message */
    if (
      (message?.plaintext || '').indexOf('forwarded a') > -1 &&
      !!message?.data?.original_channel &&
      !!message?.data?.original_msg
    ) {
      return `forwarded a message of ${
        getUser((message?.data?.original_msg?.user_id || '') as any)?.name
      } from ${message?.data?.original_channel?.name}`;
    }
    return '';
  }, [message?.plaintext]);

  const onHandlerStateChange = useCallback(
    (event: any) => {
      openMessageActionScreen({
        messageId: message?.id.toString() || '',
        name: message?.id.toString() || '',
        children: (
          <SView pointerEvents={'none'}>
            <MessageContainer
              prevMessage={previousMessage}
              pos={position}
              message={message}
              hideReactions={true}
              isInModal={true}
            />
          </SView>
        ),
      });

      MessageInputBottomSheetRef.current?.onKeepKeyboardAvoidingView();
      setAnimatedReactionLayout({x: event.absoluteX, y: event.absoluteY});
      trigger('impactLight');
    },
    [message, previousMessage, position],
  );

  const jsCallback = useCallback(
    (event: any) => {
      setAnimatedReactionLayout({x: event.absoluteX, y: event.absoluteY});
      setAnimatedReaction(EReaction.LOVE);
      trigger('impactLight');
      if (message)
        reactMessage({
          message,
          reaction: ReactionEnum.LOVE,
        }).then();
    },
    [message],
  );

  /* Gesture Long Press */
  const gestureLongPress = useMemo(
    () =>
      Gesture.LongPress()
        .enabled(!!longPressable)
        .minDuration(MESSAGE_POPUP_LONG_PRESS_DELAY)
        .maxDistance(20)
        .onStart(onHandlerStateChange),
    [onHandlerStateChange, longPressable],
  );

  const {avatarTapRef, reactionTapRef, isImageTaping} = useMessageContent();
  const doubleTabRef = useRef<GestureType | undefined>(undefined);
  const isSingleTapping = useSharedValue(0);

  /* Gesture Double Tab */
  const gestureDoubleTab = useMemo(
    () =>
      Gesture.Tap()
        .enabled(!!longPressable)
        .numberOfTaps(2)
        .onStart(e => {
          runOnJS(jsCallback)(e);
        })
        .onBegin(() => {
          isSingleTapping.value = 1;
        })
        .onFinalize(() => {
          isSingleTapping.value = reanimatedDelay(0, 300);
        })
        .withRef(doubleTabRef),
    [jsCallback, doubleTabRef, longPressable],
  );

  const seeMoreTimeVisible = useSharedValue(false);

  const translateX = useSharedValue(0);
  const animatedSlideStyle = useAnimatedStyle(
    () => ({
      transform: [{translateX: translateX.value}],
    }),
    [],
  );

  const onReply = useCallback(() => {
    TextInputRef.current?.focus();
    interactManager(() => useReplyStore.setState({replyId: messageId}), 1);
  }, [messageId]);

  const active = useSharedValue(0);

  const vibrate = useCallback(() => {
    trigger('impactLight');
  }, []);

  /* Gesture Pan */
  const panGesture = useMemo(
    () =>
      Gesture.Pan()
        .enabled(!!longPressable)
        .activeOffsetX([-10, 10])
        .failOffsetY([-10, 10])
        .onChange(e => {
          if (
            position === ChatMessagePosition.LEFT &&
            translateX.value <= 0 &&
            e.changeX <= 0
          )
            return;
          if (
            position === ChatMessagePosition.RIGHT &&
            translateX.value >= 0 &&
            e.changeX >= 0
          )
            return;

          translateX.value += e.changeX / 2;

          if (Math.round(Math.abs(translateX.value)) > 50 && !active.value) {
            active.value = 1;
            runOnJS(vibrate)();
          }
        })
        .onFinalize(event => {
          active.value = 0;

          if (Math.round(Math.abs(translateX.value)) > 50) {
            runOnJS(onReply)();
          }

          translateX.value = withSpring(0, {duration: 600, dampingRatio: 0.8});
        }),
    [vibrate, onReply, longPressable],
  );

  /* Gesture Press Tab */
  const tapRef = useRef<GestureType | undefined>(undefined);
  const onSinglePress = useCallback(() => {
    'worklet';
    if (!isImageTaping.value) {
      seeMoreTimeVisible.value = !seeMoreTimeVisible.value;
    }
  }, []);

  const singleGesture = useMemo(
    () =>
      Gesture.Tap()
        .withRef(tapRef)
        .enabled(!!longPressable)
        .onStart(onSinglePress)
        .onBegin(() => {
          isSingleTapping.value = 1;
        })
        .onFinalize(() => {
          isSingleTapping.value = reanimatedDelay(0, 300);
        }),
    [tapRef],
  );

  const compose = useMemo(
    () =>
      Gesture.Exclusive(
        gestureLongPress,
        panGesture,
        gestureDoubleTab,
        singleGesture,
      ),
    [gestureLongPress, panGesture, gestureDoubleTab, singleGesture],
  );

  /* Press outside */
  const onPressOutside = useCallback(() => {
    if (!isSingleTapping.value) {
      MessageInputBottomSheetRef.current?.onCloseBottomSheet();
    }
  }, []);

  /* rerender to avoid error of gesture */
  useMounted(100);

  /* Render */
  if (messageType === MessageTypeEnum.SYSTEM)
    return <SystemMessage message={message} messageTime={messageTime} />;

  return (
    <TapGestureHandler
      waitFor={[avatarTapRef, reactionTapRef, tapRef]}
      onActivated={onPressOutside}>
      <View style={{width: '100%'}}>
        <Day previousMessage={previousMessage} messageTime={messageTime} />
        <Container
          style={animatedSlideStyle}
          pos={position || ChatMessagePosition.LEFT}>
          <Avatar
            avatar={message?.user?.gavatar || ''}
            userId={message?.user?.id || ''}
            position={position || ChatMessagePosition.LEFT}
            shouldSeparateTime={false}
            isSameUser={isSameUser}
            isSameDay={isSameDay}
          />
          <Content pos={position || ChatMessagePosition.LEFT}>
            <Time
              message={message}
              isSameDay={isSameDay}
              isSameTopic={isSameTopic}
              isSameUser={isSameUser}
              shouldSeparateTime={shouldSeparateTime}
              pos={position || ChatMessagePosition.LEFT}
            />
            <PinnedView
              isPinned={!!message?.pin?.id}
              isBookmarked={!!message?.bookmarked}
              pinnedUser={pinnedUser}
              channelId={message?.channel_id}
            />
            {isForward ? (
              <ForwardTextFile pos={position}>{isForward}</ForwardTextFile>
            ) : null}
            {!hideInfo ? (
              message?.reply_to?.id ? (
                <ReplyMessage
                  message={message}
                  position={position || ChatMessagePosition.LEFT}
                  messageTime={messageTime}
                />
              ) : null
            ) : null}
            <GestureDetector gesture={compose}>
              <HoldItem name={message?.id || ''}>
                <MessageContainer
                  message={message}
                  prevMessage={previousMessage}
                  pos={position}
                  hideReactions={hideInfo}
                  imageTapHandlerWaitFor={[doubleTabRef]}
                />
              </HoldItem>
            </GestureDetector>
            <SeeMoreTimeView
              visible={seeMoreTimeVisible}
              since={message?.since}
            />
            <LoadStatus
              position={position}
              loadStatus={message?.loadStatus?.toString() || ''}
            />
          </Content>
        </Container>
      </View>
    </TapGestureHandler>
  );
});

export const MessageContainer = memo(
  ({
    message,
    hideReactions,
    prevMessage,
    pos,
    imageTapHandlerWaitFor,
    isReply,
    isInModal,
  }: {
    message?: IMessage;
    hideReactions?: boolean;
    isReply?: boolean;
    prevMessage?: IMessage;
    pos?: ChatMessagePosition;
    imageTapHandlerWaitFor?: React.Ref<unknown> | React.Ref<unknown>[];
    isInModal?: boolean;
  }) => {
    const position = useMemo(() => {
      if (pos) {
        return pos;
      }
      return message?.position;
    }, [pos, message?.position]);
    const messageType = useMessageType(message);

    const messageTime = useMemo(() => {
      if (!message?.since) return moment();
      return moment(message?.since * 1000);
    }, [message?.since]);

    const previousMessageTime = useMemo(() => {
      if (!prevMessage?.since) return {};
      return moment(prevMessage?.since * 1000);
    }, [prevMessage?.since]);

    const isSameUser = useMemo(() => {
      return prevMessage
        ? prevMessage?.user?.username == message?.user?.username
        : false;
    }, [prevMessage?.user, message?.user]);

    const shouldSeparateTime = useMemo(() => {
      const previousMessageType = getMessageType({message: prevMessage});

      return (
        previousMessageType === MessageTypeEnum.SYSTEM ||
        Math.abs(messageTime.diff(previousMessageTime, 'minute', true)) > 3
      );
    }, [prevMessage, messageTime, previousMessageTime]);

    const isFirst = useMemo(
      () => shouldSeparateTime || !isSameUser,
      [shouldSeparateTime, isSameUser],
    );

    const isPinned = useMemo(
      () => !!message?.pin?.id || !!message?.bookmarked,
      [message?.pin?.id, message?.bookmarked],
    );

    const isMe = useMemo(() => {
      return getMe()?.id == message?.user_id;
    }, [message?.user_id]);

    const messageRenderedByType = useMemo(() => {
      if (!message?.id) return null;

      if (message?.attachments?.length) {
        return null;
      }

      if (messageType === MessageTypeEnum.TEXT)
        return (
          <TextMessage
            isPinned={isPinned}
            message={message}
            position={position || ChatMessagePosition.RIGHT}
            isFirst={isFirst}
            isMe={isMe}
            isReply={isReply}
            isInModal={isInModal}
          />
        );
      if (messageType === MessageTypeEnum.CODE)
        return (
          <Code
            content={message?.content || ''}
            isPinned={isPinned}
            isFirst={isFirst}
            isReply={isReply}
            isInModal={isInModal}
          />
        );
      if (messageType === MessageTypeEnum.REQUEST)
        return (
          <Request
            content={message?.content || ''}
            isPinned={isPinned}
            isFirst={isFirst}
            isReply={isReply}
            isInModal={isInModal}
          />
        );
      if (messageType === MessageTypeEnum.REWARD)
        return (
          <Reward
            content={message?.content || ''}
            isPinned={isPinned}
            isFirst={isFirst}
            isReply={isReply}
            isInModal={isInModal}
          />
        );
      if (messageType === MessageTypeEnum.TASK)
        return (
          <Task
            content={message?.content || ''}
            isPinned={isPinned}
            isFirst={isFirst}
            isReply={isReply}
            isInModal={isInModal}
          />
        );
      if (messageType === MessageTypeEnum.FORMATTED)
        return (
          <Formatted
            content={message?.content || ''}
            position={position || ChatMessagePosition.LEFT}
            isPinned={isPinned}
            isFirst={isFirst}
            isMe={isMe}
            isReply={isReply}
            isInModal={isInModal}
            imageTapHandlerWaitFor={imageTapHandlerWaitFor}
          />
        );
      if (messageType === MessageTypeEnum.REMOVED_MESSAGE)
        return <RemovedMessage />;
      if (messageType === MessageTypeEnum.LIKE) return <LikeMessage />;
      if (messageType === MessageTypeEnum.BUZZ) return <BuzzMessage />;
      if (messageType === MessageTypeEnum.SINGLE_EMOTICON)
        return (
          <SingleEmoticonMessage
            displayContent={message?.displayContent || ''}
          />
        );
      // if (messageType === MessageTypeEnum.CALL) return <CallMessage channelId={message?.channel_id || ""}
      //                                                               messageTime={messageTime}/>;
      if (messageType === MessageTypeEnum.STICKER)
        return <StickerMessage content={message?.content || ''} />;
      return null;
    }, [
      messageType,
      message?.id,
      message?.content,
      message?.attachments,
      messageTime,
      position,
      message?.pin?.id,
      message?.bookmarked,
      isMe,
      imageTapHandlerWaitFor,
    ]);

    const renderAttachment = useMemo(() => {
      return (
        <Attachments
          pos={position || ChatMessagePosition.LEFT}
          message={message || fakeMessage}
          isSmall={isReply}
          messageTime={messageTime}
          isPinned={isPinned}
          isFirst={isFirst}
          isMe={isMe}
          isInModal={isInModal}
          imageTapHandlerWaitFor={imageTapHandlerWaitFor}
        />
      );
    }, [message, messageTime, imageTapHandlerWaitFor, isInModal]);

    if (!message?.id) return null;

    return (
      <>
        {messageRenderedByType}
        {renderAttachment}
        <Blocks
          message={message}
          isReply={isReply}
          isInModal={isInModal}
          isPinned={isPinned}
          imageTapHandlerWaitFor={imageTapHandlerWaitFor}
        />
        <Links
          message={message}
          isFirst={isFirst}
          isMe={isMe}
          isReply={isReply}
          isInModal={isInModal}
        />
        {hideReactions ? null : (
          <Reactions message={message} position={ChatMessagePosition.RIGHT} />
        )}
      </>
    );
  },
);

export default MessageContent;

const SView = styled.View`
  //background-color: #00008b;
  overflow: scroll;
`;

const ForwardTextFile = styled.Text<{pos?: ChatMessagePosition}>`
  font-size: 12px;
  max-width: 60%;
  text-align: ${p => p.pos || 'left'};
  color: ${styledValue.neutral2};
  margin-bottom: 4px;
`;

const SAnimatedView = styled(Animated.View)`
  width: 100%;
`;

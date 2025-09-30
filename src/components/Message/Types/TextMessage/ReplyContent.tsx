import React, {memo, useCallback, useEffect, useMemo} from 'react';
import {Moment} from 'moment';
import {Fetch, styled, translate, useAsyncFn} from '@true/core';
import {ChatMessagePosition} from '@/global';
import {IMessage, MessageTypeEnum} from '@/store/messages/types';
import {
  getMessages,
  getMessagesByQuery,
  syncMessages,
  useMessages,
  useMessagesByQuery,
} from '@/store/messages';
import Attachments from '@/components/Message/components/Attachments/Attachments';
import {MessageListRef} from '@/screens/MessageScreen/component/List/MessageList';
import {
  convertMessage,
  getMessageDisplayContent,
} from '@/store/messages/functions';
import FastImage from 'react-native-fast-image';
import {IC_REACTION_LIKE} from '@/assets';
import {View} from 'react-native';
import Formatted from '@/components/Message/Types/Formatted';
import {navigateToCommentScreen} from '@/utils/navigation';

const Wrapper = styled.TouchableOpacity<{pos: string}>`
  padding: 8px 12px 12px;
  width: 80%;
  align-self: ${p => (p.pos === 'left' ? 'flex-start' : 'flex-end')};
  border-radius: 12px;
  border-width: 1px;
  border-color: ${p => p.theme.neutral5};
  margin-bottom: 8px;
`;

const DescText = styled.Text`
  color: ${p => p.theme.neutral2};
  font-size: 13px;
`;

const ViewAttach = styled.TouchableOpacity<{pos: ChatMessagePosition}>`
  border-radius: 12px;
  border-color: ${p => p.theme.neutral5};
  opacity: 0.6;
  margin-bottom: 12px;
  align-items: ${p =>
    p.pos === ChatMessagePosition.RIGHT ? 'flex-end' : 'flex-start'};
`;

const ViewFormatted = styled.TouchableOpacity<{pos: ChatMessagePosition}>`
  border-radius: 12px;
  border-color: ${p => p.theme.neutral5};
  margin-bottom: 12px;
  align-items: ${p =>
    p.pos === ChatMessagePosition.RIGHT ? 'flex-end' : 'flex-start'};
`;

interface Props {
  pos: ChatMessagePosition;
  message?: IMessage;
  messageTime?: Moment;
}

const ReplyContent = memo(function ReplyContent({
  pos,
  message,
  messageTime,
}: Props) {
  const messages = useMessagesByQuery((message?.channel_id || '').toString());

  const displayContent = getMessageDisplayContent({
    message: message?.reply_to
      ? message?.reply_to?.content || message?.reply_to?.name || ''
      : '',
  });

  const replyMessage = useMessages(message?.reply_to?.id || '');

  /* get replied message when not load yet */
  const onRefreshMessage = useCallback(async () => {
    const replyId = message?.reply_to?.id || '';

    const {
      data: {msg},
    } = await Fetch.postWithToken<{
      msg: IMessage;
    }>('@true/m/ajax/api/message/load/get', {
      id: replyId,
    });

    syncMessages(prev => [convertMessage({...prev?.[replyId], ...msg})]);
  }, [message?.reply_to?.id]);

  useEffect(() => {
    if (replyMessage === undefined) {
      onRefreshMessage().then();
    }
  }, [message?.reply_to?.id]);

  const goToMessage = useCallback(() => {
    if (!message?.reply_to?.id) {
      return;
    }
    const index = (messages || [])?.indexOf(message.reply_to.id);

    if (typeof index !== 'undefined' && index >= 0) {
      MessageListRef?.current?.scrollToIndex({animated: true, index});
      return;
    } else {
      if (replyMessage?.id) {
        navigateToCommentScreen({
          title: replyMessage?.plaintext,
          canReply: false,
          messageId: replyMessage?.id,
        });
      }
    }
  }, [message?.reply_to?.id, messages, replyMessage]);

  const isAttachment = useMemo(() => {
    return replyMessage?.attachments?.filter(
      (item: any) =>
        (item?.tfile?.is_image &&
          item?.metatype !== 'video' &&
          item?.metatype !== 'link') ||
        item?.poll?.metatype == 'poll',
    )?.length;
  }, [replyMessage?.attachments]);

  if (!message?.reply_to || !message?.reply_to?.id) return null;

  if (!replyMessage) {
    return (
      <Wrapper pos={pos} onPress={goToMessage}>
        <DescText numberOfLines={2}>{message?.reply_to?.content}</DescText>
      </Wrapper>
    );
  }

  if (replyMessage?.messengerType === MessageTypeEnum.REMOVED_MESSAGE) {
    return (
      <Wrapper pos={pos} onPress={goToMessage}>
        <DescText numberOfLines={2}>{'This message was removed'}</DescText>
      </Wrapper>
    );
  }

  if (isAttachment) {
    return (
      <ViewAttach pos={pos} onPress={goToMessage}>
        <View pointerEvents={'none'}>
          <Attachments
            message={replyMessage}
            isSmall={true}
            messageTime={messageTime}
          />
        </View>
      </ViewAttach>
    );
  }

  if (replyMessage?.subtype == 'sticker') {
    return (
      <ViewAttach pos={pos} onPress={goToMessage}>
        <SFastImage source={{uri: displayContent}} />
      </ViewAttach>
    );
  }

  if (displayContent == '(Y)') {
    return (
      <ViewAttach pos={pos} onPress={goToMessage}>
        <SLikeFastImage source={IC_REACTION_LIKE} />
      </ViewAttach>
    );
  }

  if (replyMessage?.subtype == 'formatted') {
    return (
      <ViewFormatted pos={pos} onPress={goToMessage}>
        <View pointerEvents={'none'}>
          <Formatted
            content={replyMessage?.content}
            position={pos || ChatMessagePosition.LEFT}
            isReply={true}
          />
        </View>
      </ViewFormatted>
    );
  }

  return (
    <Wrapper pos={pos} onPress={goToMessage}>
      <DescText numberOfLines={2}>{displayContent}</DescText>
    </Wrapper>
  );
});

export default ReplyContent;

const SFastImage = styled(FastImage)`
  height: 64px;
  width: 64px;
`;

const SLikeFastImage = styled.Image`
  height: 44px;
  width: 44px;
`;

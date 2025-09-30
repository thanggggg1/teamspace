import {AnimatedBottomSpace, FullScreenWrapper, UIText} from '@true/ui';
import {
  FileType,
  interactManager,
  styled,
  ToastService,
  useNavigationParams,
} from '@true/core';
import React, {memo, useCallback, useEffect, useState} from 'react';
import {MessageHeader} from './MessageHeader';
import {
  InputBar,
  InputBarProps,
  InputKeyboardAvoidingView,
  KeyboardRef,
} from './component/Input';
import {InputBottomSheet, InputBottomSheetProvider} from './component';
import {MessageList} from './component/List';
import {IMessage} from '@/store/messages/types';
import {useUpdateEffect} from 'react-use';
import {sendMessage, uploadFile} from '@/store/messages/sendFunctions';
import {
  fetchChannelByUserId,
  requestCreateDirectMessage,
} from '@/store/channels/functions';
import {MSEmit, setActiveChannel, useSocketState} from '@/components/Socket';
import {MessageListPinned} from '@/screens/MessageScreen/screens/PinnedScreen/MessageListPinned';
import {useReplyStore} from '@/screens/MessageScreen/component/Input/replyStore';
import {MessageInputBottomSheetRef, ReplyingRef} from './ref';
import {MessageListRef} from '@/screens/MessageScreen/component/List/MessageList';
import {MessageProvider} from '@/screens/MessageScreen/provider';
import {AppState, Platform} from 'react-native';
import LoadingModal from '@/components/LoadingModal';
import {useChannels} from '@/store/channels';
import {useBackHandler} from '@/hooks/useBackHandler';
import {useAppProvider} from '@/contexts/AppContext';

export interface MessageScreenProps {
  channelId?: string; // open conversation by channel id
  getByUserId?: string; // open conversation by userId
  messageId?: string; // dung de open message comment modal
  replyingMessage?: IMessage; // thong tin replying
}

export const MessageScreen = memo(function MessageScreen() {
  const {channelId: pChannelId, getByUserId: pGetByUserId} =
    useNavigationParams<MessageScreenProps>();

  const [getByUserId, setByUserId] = useState(pGetByUserId);
  const [channelId, setChannelId] = useState(pChannelId || '');

  useBackHandler();

  useUpdateEffect(() => {
    setChannelId(pChannelId || '');
    setByUserId(pGetByUserId || '');
  }, [pChannelId]);

  const {state} = useSocketState();

  useEffect(() => {
    if (state !== 'AUTHENTICATED') return;
    if (channelId) {
      MSEmit.activeChannel(channelId.toString());
      setActiveChannel(channelId);
    }

    const appState = AppState.addEventListener('change', state => {
      if (state !== 'active') {
        MSEmit.activeChannel(0);
        setActiveChannel('');
        return;
      }
      if (channelId) {
        MSEmit.activeChannel(channelId.toString());
        setActiveChannel(channelId);
      }
    });

    return () => {
      MSEmit.activeChannel(0);
      setActiveChannel('');
      appState.remove();
    };
  }, [channelId, state]);

  const [createChannelLoading, setCreateChannelLoading] = useState(false);

  const {scrollOffset} = useAppProvider();

  const createChannel = useCallback(
    async (content: string) => {
      /* create direct channel */
      if (!getByUserId) return;
      setCreateChannelLoading(true);
      try {
        const _channel = await requestCreateDirectMessage({
          content,
          users: getByUserId,
        });
        if (_channel?.id) {
          setChannelId(_channel.id);
          setByUserId(undefined);
          // replaceToMessageScreen({channelId: _channel.id});
          ToastService.simpleShow('Create channel successfully');
        }
      } catch (e: any) {
        ToastService.simpleShow(e.message);
      }

      setCreateChannelLoading(false);
    },
    [getByUserId],
  );

  /* onSend */
  const onSend = useCallback(
    async (content: string, replyId?: string) => {
      if (getByUserId) return createChannel(content);

      if (channelId)
        await sendMessage(
          {
            content,
            channel_id: channelId,
            type: 'text',
            reply_to: replyId,
          },
          scrollOffset.value < 100,
        );
    },
    [channelId, getByUserId],
  );
  /* onStickerSend */
  const onStickerSend = useCallback(
    async (url: string) => {
      const replyId = useReplyStore.getState().replyId;

      if (channelId) {
        ReplyingRef.current?.clear();
        interactManager(() => {
          MessageListRef.current?.scrollToOffset({offset: 0, animated: true});
        }, 300);
        await sendMessage(
          {
            content: url,
            channel_id: channelId,
            type: 'sticker',
            reply_to: replyId,
          },
          scrollOffset.value < 100,
        );
      }
    },
    [channelId, ReplyingRef.current, MessageListRef.current],
  );

  /* onUpload */
  const onUpload = useCallback(
    async (files: FileType[]) => {
      if (channelId)
        await uploadFile(
          {
            file: files,
            channel_id: channelId,
          },
          scrollOffset.value < 100,
        );
    },
    [channelId],
  );

  /* determine if there's no channelId, then have to fetch by user id */
  const fetchChannelByUser = useCallback(async () => {
    if (!Number(getByUserId)) return;
    let channel = await fetchChannelByUserId(getByUserId as string);
    if (channel?.id) {
      setChannelId(channel?.id);
      setByUserId(undefined);
    }

    return channel?.id;
  }, [getByUserId]);

  useEffect(() => {
    if (!Number(getByUserId)) return;
    fetchChannelByUser().then();
  }, [getByUserId]);

  return (
    <FullScreenWrapper>
      <LoadingModal isVisible={createChannelLoading} />
      <MessageProvider>
        <InputBottomSheetProvider keyboardRef={KeyboardRef}>
          <MessageHeader id={channelId} getByUserId={getByUserId} />
          <MessageListPinned channelId={channelId} />
          <InputKeyboardAvoidingView>
            <MessageList channelId={channelId} getByUserId={getByUserId} />
            <InputMessage channelId={channelId as string} onSend={onSend} />
          </InputKeyboardAvoidingView>
          <InputBottomSheet
            ref={MessageInputBottomSheetRef}
            onSendSticker={onStickerSend}
            onUpload={onUpload}
          />
        </InputBottomSheetProvider>
      </MessageProvider>
    </FullScreenWrapper>
  );
});

const InputMessage = memo(function InputMessage(props: InputBarProps) {
  const channel = useChannels(props.channelId);
  if (channel?.admin_only?.toString() == '1')
    return (
      <SView>
        <SText>Only admin is able to send messages in this channel</SText>
        <AnimatedBottomSpace />
      </SView>
    );
  return <InputBar {...props} />;
});

const SView = styled.View`
  align-items: center;
  border-top-width: 1px;
  padding: 12px;
  border-color: ${p => p.theme.neutral6};
  background-color: ${p => p.theme.neutral8};
`;

const SText = styled(UIText.CaptionMedium400)`
  color: ${p => p.theme.neutral1};
`;
